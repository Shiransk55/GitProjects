(() => {
  "use strict";

  const VIEW_META = {
    monitor: {
      title: "Live Surveillance Monitor",
      subtitle: "Real-time person localization & 16-frame action recognition"
    },
    alerts: {
      title: "Evidence Vault & Incident Log",
      subtitle: "Captured frames (evidence.jpg) and automated SMTP alert history"
    },
    analytics: {
      title: "Model & Inference Pipeline",
      subtitle: "YOLOv8n person detection + VideoMAE spatiotemporal classification"
    },
    settings: {
      title: "System Configuration",
      subtitle: "Thresholds, adaptive frame-skipping, and email alert settings"
    }
  };

  const CAMERAS = [
    { id: "CAM-01", name: "Front Porch", theme: "porch" },
    { id: "CAM-02", name: "Living Room", theme: "living" },
    { id: "CAM-03", name: "Garage Entry", theme: "garage" },
    { id: "CAM-04", name: "Back Patio", theme: "patio" }
  ];

  const state = {
    view: "monitor",
    source: "simulated", // simulated | webcam | upload
    scenario: "normal",  // normal | loitering | theft
    quadMode: false,
    irMode: false,
    device: "cuda",      // cuda | cpu
    threshold: 0.60,
    showBoxes: true,
    showHud: true,
    audioEnabled: false,
    alertSent: false,
    senderEmail: "security-bot@example.com",
    receiverEmail: "homeowner@example.com",
    frameCount: 0,
    bufferHead: 0,
    confidence: 0.11,
    history: Array(60).fill(0.11),
    bufferTheftFlags: Array(16).fill(false),
    events: [],
    incidents: [],
    activeFilter: "all",
    webcamStream: null,
    audioCtx: null
  };

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Initialize Buffer Strip Slots
  function initBufferStrip() {
    const strip = $("#buffer-strip");
    strip.innerHTML = "";
    for (let i = 0; i < 16; i++) {
      const slot = document.createElement("div");
      slot.className = "buffer-slot filled";
      slot.innerHTML = `<span>F${String(i + 1).padStart(2, "0")}</span><div class="buffer-bar"></div>`;
      strip.appendChild(slot);
    }
  }

  function updateBufferStrip(isTheft) {
    const slots = $$("#buffer-strip .buffer-slot");
    state.bufferHead = (state.bufferHead + 1) % 16;
    state.bufferTheftFlags[state.bufferHead] = isTheft;

    slots.forEach((slot, idx) => {
      slot.classList.toggle("active-head", idx === state.bufferHead);
      slot.classList.toggle("theft-frame", state.bufferTheftFlags[idx]);
    });
  }

  // Toast Notification
  function showToast(message, type = "info") {
    const container = $("#toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      toast.style.transition = "all 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 3400);
  }

  // Optional Subtle Web Audio Chime
  function playAlertTone() {
    if (!state.audioEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!state.audioCtx) state.audioCtx = new AudioCtx();
      const ctx = state.audioCtx;
      const now = ctx.currentTime;
      [780, 580].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.14);
        gain.gain.setValueAtTime(0.08, now + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.14);
        osc.stop(now + i * 0.14 + 0.13);
      });
    } catch {
      // Ignore audio context restrictions
    }
  }

  // View Switching
  function switchView(viewName) {
    state.view = viewName;
    $$(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    $$(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewName}`);
    });
    const meta = VIEW_META[viewName];
    if (meta) {
      $("#page-title").textContent = meta.title;
      $("#page-subtitle").textContent = meta.subtitle;
    }
    $("#sidebar").classList.remove("open");
    if (viewName === "analytics") {
      drawTrainingChart();
    }
  }

  // Clock
  function updateClock() {
    const now = new Date();
    $("#live-clock").textContent = now.toLocaleTimeString("en-GB", { hour12: false });
  }

  // Hardware Mode Display
  function syncDeviceUI() {
    const isCuda = state.device === "cuda";
    const yoloSkip = isCuda ? 3 : 5;
    const maeSkip = isCuda ? 8 : 20;
    $("#tele-device").textContent = isCuda ? "CUDA (GPU)" : "CPU Fallback";
    $("#tele-yolo-skip").textContent = `Every ${yoloSkip} frames`;
    $("#tele-mae-skip").textContent = `Every ${maeSkip} frames`;
    $("#sidebar-device-label").textContent = `${isCuda ? "CUDA" : "CPU"} Mode • Skip ${yoloSkip}/${maeSkip}`;
    $("#setting-device").value = state.device;
  }

  // Live Event Stream
  function pushEvent(kind, text) {
    const time = new Date().toLocaleTimeString("en-GB", { hour12: false });
    state.events.unshift({ kind, text, time });
    if (state.events.length > 20) state.events.pop();
    renderEventList();
  }

  function renderEventList() {
    const list = $("#live-event-list");
    list.innerHTML = state.events
      .map(
        (ev) => `
      <li class="event-item">
        <span class="event-dot ${ev.kind}"></span>
        <div>
          <div>${ev.text}</div>
          <div class="event-meta mono">${ev.time}</div>
        </div>
      </li>`
      )
      .join("");
  }

  // Evidence Snapshot Generator & Vault
  function captureSnapshot(camIdx) {
    const canvas = $(`#cam-canvas-${camIdx}`);
    return canvas ? canvas.toDataURL("image/jpeg", 0.88) : "";
  }

  function addIncident({ camera, type, confidence, emailSent, imageUrl }) {
    const now = new Date();
    const id = `INC-${String(Math.floor(1000 + Math.random() * 9000))}`;
    state.incidents.unshift({
      id,
      camera,
      type, // theft | warning
      confidence,
      emailSent,
      timestamp: now.toLocaleString(),
      imageUrl: imageUrl || captureSnapshot(0)
    });
    $("#alert-count-badge").textContent = state.incidents.length;
    renderVault();
  }

  function renderVault() {
    const grid = $("#vault-grid");
    const filtered = state.incidents.filter((item) => {
      if (state.activeFilter === "all") return true;
      if (state.activeFilter === "theft") return item.type === "theft";
      if (state.activeFilter === "warning") return item.type === "warning";
      if (state.activeFilter === "email") return item.emailSent;
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="card full-span" style="text-align:center; padding:36px;">
          <p class="muted">No incidents match this filter. Trigger a theft scenario in Live Monitor or capture test evidence.</p>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item, idx) => `
      <article class="evidence-card">
        <img class="evidence-thumb" src="${item.imageUrl}" alt="Evidence ${item.id}" />
        <div class="evidence-body">
          <div class="evidence-top">
            <span class="evidence-title">${item.camera}</span>
            <span class="cam-tag status-tag ${item.type === "theft" ? "theft" : "normal"}">
              ${item.type === "theft" ? "THEFT" : "WARNING"} • ${(item.confidence * 100).toFixed(1)}%
            </span>
          </div>
          <div class="evidence-meta mono">${item.id} • ${item.timestamp}</div>
          <div class="evidence-foot">
            <span class="badge-soft mono">${item.emailSent ? "SMTP Sent ✓" : "Local Log"}</span>
            <button class="btn btn-sm btn-secondary" data-inspect="${idx}" data-id="${item.id}">Inspect Frame</button>
          </div>
        </div>
      </article>`
      )
      .join("");

    $$("[data-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const inc = state.incidents.find((x) => x.id === btn.dataset.id);
        if (inc) openEvidenceModal(inc);
      });
    });
  }

  function openEvidenceModal(inc) {
    $("#modal-title").textContent = `Evidence Snapshot • ${inc.id}`;
    $("#modal-meta").textContent = `${inc.camera} | ${inc.timestamp}`;
    $("#modal-image").src = inc.imageUrl;
    $("#download-evidence-link").href = inc.imageUrl;
    $("#modal-details").innerHTML = `
      <div class="kv-item">
        <span class="kv-label">Classification</span>
        <span class="kv-val mono">${inc.type.toUpperCase()}</span>
      </div>
      <div class="kv-item">
        <span class="kv-label">VideoMAE Score</span>
        <span class="kv-val mono">${(inc.confidence * 100).toFixed(1)}%</span>
      </div>
      <div class="kv-item">
        <span class="kv-label">Email Dispatch</span>
        <span class="kv-val mono">${inc.emailSent ? "evidence.jpg attached" : "Suppressed"}</span>
      </div>`;
    $("#evidence-modal").classList.remove("hidden");
  }

  // Procedural CCTV Canvas Renderer
  function drawCameraFrame(camIdx, t) {
    const canvas = $(`#cam-canvas-${camIdx}`);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const cam = CAMERAS[camIdx];

    // If primary cam is using webcam or uploaded video, draw video element
    if (camIdx === 0 && state.source !== "simulated") {
      const vid = state.source === "webcam" ? $("#webcam-video") : $("#uploaded-video");
      if (vid && vid.readyState >= 2) {
        ctx.drawImage(vid, 0, 0, w, h);
        if (state.irMode) {
          ctx.fillStyle = "rgba(16, 185, 129, 0.22)";
          ctx.fillRect(0, 0, w, h);
        }
        drawDetectionsAndHud(ctx, camIdx, w, h, t, true);
        return;
      }
    }

    // Simulated Environment Background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    if (state.irMode) {
      bgGrad.addColorStop(0, "#071812");
      bgGrad.addColorStop(1, "#0b291e");
    } else {
      bgGrad.addColorStop(0, "#0b1220");
      bgGrad.addColorStop(1, "#111b2e");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Architectural perspective room/porch lines
    ctx.strokeStyle = state.irMode ? "rgba(52, 211, 153, 0.16)" : "rgba(148, 163, 184, 0.14)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    // Floor horizon
    ctx.moveTo(0, h * 0.68);
    ctx.lineTo(w, h * 0.68);
    // Perspective walls
    ctx.moveTo(w * 0.18, 0);
    ctx.lineTo(w * 0.18, h * 0.68);
    ctx.lineTo(0, h);
    ctx.moveTo(w * 0.82, 0);
    ctx.lineTo(w * 0.82, h * 0.68);
    ctx.lineTo(w, h);
    ctx.stroke();

    // Door / Entryway prop
    ctx.fillStyle = state.irMode ? "rgba(16, 185, 129, 0.08)" : "rgba(30, 41, 59, 0.65)";
    ctx.fillRect(w * 0.36, h * 0.16, w * 0.18, h * 0.52);
    ctx.strokeRect(w * 0.36, h * 0.16, w * 0.18, h * 0.52);

    // Package / Valuable object prop on porch/table
    if (cam.theme === "porch" || cam.theme === "living") {
      const pkgTaken = camIdx === 0 && state.scenario === "theft" && Math.sin(t * 2.2) > 0;
      if (!pkgTaken) {
        ctx.fillStyle = state.irMode ? "#34d399" : "#b45309";
        ctx.fillRect(w * 0.43, h * 0.63, 46, 28);
        ctx.strokeStyle = "rgba(255,255,255,0.25)";
        ctx.strokeRect(w * 0.43, h * 0.63, 46, 28);
      }
    }

    drawDetectionsAndHud(ctx, camIdx, w, h, t, false);
  }

  function drawDetectionsAndHud(ctx, camIdx, w, h, t, isLiveVideo) {
    const isPrimary = camIdx === 0;
    const isTheft = isPrimary && state.confidence > state.threshold;
    const isLoitering = isPrimary && state.scenario === "loitering";
    const personActive = isPrimary || camIdx === 1 || Math.sin(t * 0.5 + camIdx) > 0.25;

    if (personActive) {
      // Motion trajectory
      let px = w * 0.5 + Math.sin(t * (isTheft ? 1.8 : 0.75) + camIdx * 1.4) * (w * 0.22);
      if (isLoitering) px = w * 0.46 + Math.sin(t * 0.6) * 26;
      const py = h * 0.34;
      const pw = w * 0.12;
      const ph = h * 0.44;

      if (!isLiveVideo) {
        // Draw stylized person silhouette
        ctx.save();
        ctx.fillStyle = state.irMode ? "rgba(167, 243, 208, 0.72)" : "rgba(203, 213, 225, 0.75)";
        // Head
        ctx.beginPath();
        ctx.arc(px + pw * 0.5, py + ph * 0.12, pw * 0.22, 0, Math.PI * 2);
        ctx.fill();
        // Torso & legs
        ctx.beginPath();
        ctx.roundRect(px + pw * 0.22, py + ph * 0.24, pw * 0.56, ph * 0.42, 10);
        ctx.fill();
        ctx.fillRect(px + pw * 0.26, py + ph * 0.64, pw * 0.18, ph * 0.34);
        ctx.fillRect(px + pw * 0.56, py + ph * 0.64, pw * 0.18, ph * 0.34);
        ctx.restore();
      }

      // YOLOv8 Bounding Box
      if (state.showBoxes) {
        const boxColor = isTheft ? "#ef4444" : "#10b981";
        const label = isTheft ? "THEFT" : "Normal";
        ctx.save();
        ctx.strokeStyle = boxColor;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(px, py, pw, ph);

        // Label badge
        const tagText = `${label} • person 0.94`;
        ctx.font = "600 12px 'JetBrains Mono', monospace";
        const textW = ctx.measureText(tagText).width + 12;
        ctx.fillStyle = boxColor;
        ctx.fillRect(px, Math.max(0, py - 22), textW, 20);
        ctx.fillStyle = "#ffffff";
        ctx.fillText(tagText, px + 6, Math.max(14, py - 8));
        ctx.restore();
      }

      if (isPrimary) {
        $("#cam0-persons").textContent = "1 Person";
      }
    } else if (isPrimary) {
      $("#cam0-persons").textContent = "0 Persons";
    }

    // HUD & Alert Overlay (mirrors cv2.putText in surveillance.py)
    if (state.showHud) {
      ctx.save();
      ctx.font = "500 12px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(241, 245, 249, 0.85)";
      const stamp = new Date().toISOString().replace("T", " ").slice(0, 19);
      ctx.fillText(`${CAMERAS[camIdx].id} // ${stamp}`, 14, h - 14);
      ctx.restore();
    }

    if (isTheft) {
      ctx.save();
      ctx.font = "700 26px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#ef4444";
      ctx.fillText("!!! THEFT DETECTED !!!", 28, 44);
      ctx.restore();
    }

    // Card state badges
    const stateTag = $(`#cam${camIdx}-state`);
    if (stateTag) {
      stateTag.textContent = isTheft ? "THEFT" : "Normal";
      stateTag.className = `cam-tag status-tag ${isTheft ? "theft" : "normal"}`;
    }
    const card = canvas.closest(".camera-card");
    if (card) card.classList.toggle("alert-border", isTheft);
  }

  // Sparkline Chart
  function drawSparkline() {
    const canvas = $("#sparkline-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Threshold line
    const threshY = h - state.threshold * (h - 12) - 6;
    ctx.strokeStyle = "rgba(239, 68, 68, 0.45)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, threshY);
    ctx.lineTo(w, threshY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Series line
    ctx.beginPath();
    state.history.forEach((val, i) => {
      const x = (i / (state.history.length - 1)) * w;
      const y = h - val * (h - 12) - 6;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = state.confidence > state.threshold ? "#ef4444" : "#38bdf8";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Analytics Training Chart
  function drawTrainingChart() {
    const canvas = $("#training-chart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const pad = 34;
    const epochs = 15;
    const accData = [0.58, 0.66, 0.72, 0.77, 0.81, 0.84, 0.86, 0.88, 0.90, 0.91, 0.92, 0.93, 0.935, 0.938, 0.938];
    const lossData = [0.69, 0.56, 0.47, 0.39, 0.33, 0.28, 0.24, 0.21, 0.19, 0.17, 0.16, 0.15, 0.145, 0.14, 0.138];

    // Axes
    ctx.strokeStyle = "rgba(148, 163, 184, 0.2)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, 14);
    ctx.lineTo(pad, h - pad);
    ctx.lineTo(w - 16, h - pad);
    ctx.stroke();

    const plotLine = (arr, color) => {
      ctx.beginPath();
      arr.forEach((v, i) => {
        const x = pad + (i / (epochs - 1)) * (w - pad - 20);
        const y = h - pad - v * (h - pad - 24);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    };

    plotLine(accData, "#10b981");
    plotLine(lossData, "#38bdf8");

    ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#10b981";
    ctx.fillText("● Val Accuracy (93.8%)", pad + 12, 22);
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("● Train Loss (0.138)", pad + 185, 22);
    ctx.fillStyle = "#64748b";
    ctx.fillText("Epoch 1", pad, h - 10);
    ctx.fillText("Epoch 15", w - 70, h - 10);
  }

  // Telemetry Tick (runs ~5 times/sec for smooth VideoMAE inference UI)
  function stepInference() {
    let target = 0.10 + Math.random() * 0.08;
    if (state.scenario === "loitering") {
      target = 0.43 + Math.random() * 0.11;
    } else if (state.scenario === "theft") {
      target = 0.84 + Math.random() * 0.11;
    }

    // Smooth exponential moving average
    state.confidence = state.confidence * 0.65 + target * 0.35;
    const pct = Math.min(99.5, Math.max(1, state.confidence * 100));
    const isTheft = state.confidence > state.threshold;
    const isWarn = !isTheft && state.confidence > state.threshold * 0.72;

    state.history.push(state.confidence);
    if (state.history.length > 60) state.history.shift();

    // Update UI Gauge
    $("#confidence-value").textContent = `${pct.toFixed(1)}%`;
    $("#prob-theft").textContent = `${pct.toFixed(1)}%`;
    $("#prob-normal").textContent = `${(100 - pct).toFixed(1)}%`;

    const bar = $("#confidence-bar");
    bar.style.width = `${pct}%`;
    bar.className = `progress-fill ${isTheft ? "theft" : isWarn ? "warning" : ""}`;

    const label = $("#confidence-label");
    label.textContent = isTheft ? "THEFT" : isWarn ? "SUSPICIOUS" : "NORMAL";
    label.className = `gauge-class ${isTheft ? "theft" : isWarn ? "warning" : "normal"}`;

    // Global Status Chip
    const chip = $("#global-status-chip");
    const chipText = $("#global-status-text");
    chip.dataset.state = isTheft ? "theft" : isWarn ? "warning" : "normal";
    chipText.textContent = isTheft ? "THEFT DETECTED" : isWarn ? "ELEVATED MOTION" : "SYSTEM NORMAL";

    updateBufferStrip(isTheft);
    drawSparkline();

    // Handle Alert Dispatch (mirrors send_alert + alert_sent cooldown)
    if (isTheft && !state.alertSent) {
      state.alertSent = true;
      $("#tele-email-state").textContent = "Sent (Cooldown)";
      $("#theft-banner").classList.remove("hidden");
      $("#theft-banner-detail").textContent =
        `CAM-01 Front Porch • Confidence ${pct.toFixed(1)}% • evidence.jpg attached to ${state.receiverEmail}`;

      const snap = captureSnapshot(0);
      addIncident({
        camera: "CAM-01 • Front Porch",
        type: "theft",
        confidence: state.confidence,
        emailSent: true,
        imageUrl: snap
      });
      pushEvent("theft", `THEFT detected (${pct.toFixed(1)}%) — Email dispatched`);
      showToast(`🚨 Theft detected (${pct.toFixed(1)}%)! Evidence snapshot captured.`, "theft");
      playAlertTone();
    }
  }

  // Render Animation Loop (~30 FPS)
  function renderLoop(ts) {
    const t = ts * 0.001;
    state.frameCount++;
    const visibleCams = state.quadMode ? 4 : 1;
    for (let i = 0; i < visibleCams; i++) {
      drawCameraFrame(i, t);
    }
    requestAnimationFrame(renderLoop);
  }

  // Seed Initial Demo Incidents
  function seedInitialVault() {
    drawCameraFrame(0, 1.2);
    const sample1 = captureSnapshot(0);
    drawCameraFrame(1, 2.4);
    const sample2 = captureSnapshot(1);

    state.incidents = [
      {
        id: "INC-4092",
        camera: "CAM-01 • Front Porch",
        type: "theft",
        confidence: 0.892,
        emailSent: true,
        timestamp: "Today, 02:14:08 AM",
        imageUrl: sample1
      },
      {
        id: "INC-4087",
        camera: "CAM-02 • Living Room",
        type: "warning",
        confidence: 0.514,
        emailSent: false,
        timestamp: "Yesterday, 11:42:31 PM",
        imageUrl: sample2
      }
    ];
    $("#alert-count-badge").textContent = state.incidents.length;
    renderVault();

    pushEvent("normal", "YOLOv8n & VideoMAE-base initialized");
    pushEvent("warning", "CAM-02 elevated motion (51.4%) — below threshold");
  }

  // Webcam / Video Upload Handling
  async function setSource(source) {
    // Stop existing webcam if switching away
    if (state.webcamStream && source !== "webcam") {
      state.webcamStream.getTracks().forEach((tr) => tr.stop());
      state.webcamStream = null;
    }

    if (source === "webcam") {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        state.webcamStream = stream;
        const vid = $("#webcam-video");
        vid.srcObject = stream;
        await vid.play();
        state.source = "webcam";
        showToast("Live webcam stream active on CAM-01.", "success");
      } catch {
        showToast("Webcam permission denied or unavailable. Staying on simulated feeds.", "theft");
        source = "simulated";
      }
    } else if (source === "upload") {
      $("#video-upload-input").click();
      return;
    } else {
      state.source = "simulated";
    }

    $$("#source-selector .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.source === state.source);
    });
  }

  // Bind UI Listeners
  function bindEvents() {
    $$(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    $("#mobile-menu-btn").addEventListener("click", () => {
      $("#sidebar").classList.toggle("open");
    });

    $$("#source-selector .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => setSource(btn.dataset.source));
    });

    $("#video-upload-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const vid = $("#uploaded-video");
      vid.src = URL.createObjectURL(file);
      vid.play();
      state.source = "upload";
      $$("#source-selector .seg-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.source === "upload");
      });
      showToast(`Loaded video clip: ${file.name}`, "success");
    });

    $$("#scenario-selector .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scenario = btn.dataset.scenario;
        $$("#scenario-selector .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        pushEvent(
          state.scenario === "theft" ? "theft" : state.scenario === "loitering" ? "warning" : "normal",
          `Scenario switched to ${state.scenario.toUpperCase()}`
        );
      });
    });

    $("#layout-toggle-btn").addEventListener("click", (e) => {
      state.quadMode = !state.quadMode;
      const grid = $("#viewport-grid");
      grid.classList.toggle("quad-mode", state.quadMode);
      grid.classList.toggle("single-mode", !state.quadMode);
      e.currentTarget.textContent = state.quadMode ? "Single View (1)" : "Grid View (4)";
    });

    $("#ir-toggle-btn").addEventListener("click", (e) => {
      state.irMode = !state.irMode;
      e.currentTarget.classList.toggle("active", state.irMode);
    });

    $("#toggle-device-btn").addEventListener("click", () => {
      state.device = state.device === "cuda" ? "cpu" : "cuda";
      syncDeviceUI();
      showToast(`Switched compute profile to ${state.device.toUpperCase()}.`);
    });

    $("#reset-alert-btn").addEventListener("click", () => {
      state.alertSent = false;
      $("#tele-email-state").textContent = "Armed (Ready)";
      $("#theft-banner").classList.add("hidden");
      showToast("Alert cooldown reset (alert_sent = False).", "success");
    });

    $("#dismiss-banner-btn").addEventListener("click", () => {
      $("#theft-banner").classList.add("hidden");
    });

    $("#inspect-latest-btn").addEventListener("click", () => {
      if (state.incidents[0]) openEvidenceModal(state.incidents[0]);
    });

    $("#view-all-alerts-btn").addEventListener("click", () => switchView("alerts"));

    $$("#vault-filters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.activeFilter = pill.dataset.filter;
        $$("#vault-filters .filter-pill").forEach((p) => p.classList.toggle("active", p === pill));
        renderVault();
      });
    });

    $("#simulate-incident-btn").addEventListener("click", () => {
      const snap = captureSnapshot(0);
      addIncident({
        camera: "CAM-01 • Manual Capture",
        type: "theft",
        confidence: Math.max(state.confidence, 0.85),
        emailSent: true,
        imageUrl: snap
      });
      showToast("Manual evidence snapshot saved to Vault.", "success");
    });

    $("#clear-vault-btn").addEventListener("click", () => {
      state.incidents = [];
      $("#alert-count-badge").textContent = "0";
      renderVault();
    });

    // Settings
    $("#setting-threshold").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      state.threshold = val / 100;
      $("#setting-threshold-val").textContent = `${val}%`;
      $("#threshold-pill").textContent = `Threshold: ${val}%`;
      $("#threshold-marker").style.left = `${val}%`;
    });

    $("#setting-device").addEventListener("change", (e) => {
      state.device = e.target.value;
      syncDeviceUI();
    });

    $("#setting-boxes").addEventListener("change", (e) => {
      state.showBoxes = e.target.checked;
    });

    $("#setting-hud").addEventListener("change", (e) => {
      state.showHud = e.target.checked;
      $$(".scanline-overlay").forEach((el) => el.classList.toggle("off", !state.showHud));
    });

    $("#setting-audio").addEventListener("change", (e) => {
      state.audioEnabled = e.target.checked;
    });

    const updateEmailPreview = () => {
      state.senderEmail = $("#setting-sender").value || "security-bot@example.com";
      state.receiverEmail = $("#setting-receiver").value || "homeowner@example.com";
      $("#email-preview-body").innerHTML =
        `From: ${state.senderEmail} → To: ${state.receiverEmail}<br />` +
        `Body: "Theft detected with ${(Math.max(state.confidence, 0.88) * 100).toFixed(1)}% confidence."<br />` +
        `Attachment: <code class="mono">evidence.jpg</code>`;
    };

    $("#setting-sender").addEventListener("input", updateEmailPreview);
    $("#setting-receiver").addEventListener("input", updateEmailPreview);

    $("#test-email-btn").addEventListener("click", () => {
      showToast(`Simulated SMTP SSL alert sent to ${state.receiverEmail} with evidence.jpg.`, "success");
    });

    // Modal
    $("#close-modal-btn").addEventListener("click", () => $("#evidence-modal").classList.add("hidden"));
    $("#modal-close-action").addEventListener("click", () => $("#evidence-modal").classList.add("hidden"));
    $("#evidence-modal").addEventListener("click", (e) => {
      if (e.target.id === "evidence-modal") $("#evidence-modal").classList.add("hidden");
    });
  }

  // Boot
  function init() {
    initBufferStrip();
    syncDeviceUI();
    bindEvents();
    seedInitialVault();
    updateClock();
    setInterval(updateClock, 1000);
    setInterval(stepInference, 220);
    requestAnimationFrame(renderLoop);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
