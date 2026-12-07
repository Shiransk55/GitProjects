AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true
});

// About Section - start
const aboutSection = document.querySelector('#about .row');
if (aboutSection) {
  const img = aboutSection.querySelector('img');
  if (img) {
    aboutSection.classList.add('has-image');
  } else {
    aboutSection.classList.remove('has-image');
  }
}
// About Section - end



// Videos Section - start
const mainVideoContainer = document.getElementById("mainVideo");
const thumbnailRow = document.getElementById("thumbnailRow");
const videoSection = document.querySelector(".video-section");

if (mainVideoContainer && thumbnailRow && videoSection) {
  let currentIndex = 0;
  let videoLinks = [
    "https://www.youtube.com/embed/wkQuOrsgVGY?enablejsapi=1",
    "https://www.youtube.com/embed/u6_wBEdQFf4?enablejsapi=1",
    "https://www.youtube.com/embed/R983WNW9GTY?enablejsapi=1",
    "https://player.vimeo.com/video/55073825",
    "https://player.vimeo.com/video/85517984",
    "https://player.vimeo.com/video/183577091"
  ];

if (typeof videoData !== 'undefined' && videoData.length > 0) {
  videoLinks = videoData.map(v => v.url);
}


  const thumbnails = [];
  let youTubePlayer = null;
  let vimeoPlayer = null;
  let currentPlatform = null;
  let hasAutoplayedFirst = false;

  function getYouTubeThumbnail(link) {
    let videoId = "";
    if (link.includes("/embed/")) {
      videoId = link.split("/embed/")[1].split("?")[0];
    } else if (link.includes("watch?v=")) {
      videoId = link.split("watch?v=")[1].split("&")[0];
    } else if (link.includes("youtu.be/")) {
      videoId = link.split("youtu.be/")[1].split("?")[0];
    }
    return `https://img.youtube.com/vi/${videoId}/0.jpg`;
  }

  function extractVimeoId(url) {
    const regExp = /(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/;
    const match = url.match(regExp);
    return match ? match[1] : null;
  }

  function getVimeoThumbnail(link) {
    const vimeoId = extractVimeoId(link);
    return `https://vumbnail.com/${vimeoId}.jpg`;
  }

  function loadVideoPlayer(index, autoplay = false) {
    const link = videoLinks[index];
    currentPlatform = link.includes("youtube") || link.includes("youtu.be") ? "youtube" : "vimeo";

    if (youTubePlayer) {
      youTubePlayer.destroy();
      youTubePlayer = null;
    }
    if (vimeoPlayer) {
      vimeoPlayer.unload();
      vimeoPlayer = null;
    }

    mainVideoContainer.innerHTML = "";

    if (currentPlatform === "youtube") {
      let ytId = "";
    if (link.includes("/embed/")) {
      ytId = link.split("/embed/")[1].split("?")[0];
    } else if (link.includes("watch?v=")) {
      ytId = link.split("watch?v=")[1].split("&")[0];
    } else if (link.includes("youtu.be/")) {
      ytId = link.split("youtu.be/")[1].split("?")[0];
    }
      const ytIframe = document.createElement("div");
      ytIframe.id = "ytPlayer";
      mainVideoContainer.appendChild(ytIframe);

      youTubePlayer = new YT.Player("ytPlayer", {
        videoId: ytId,
        events: {
          onReady: (event) => {
            if (autoplay) event.target.playVideo();
          }
        }
      });
    } else {
      const vimeoId = extractVimeoId(link);
      const iframe = document.createElement("iframe");
      iframe.src = `https://player.vimeo.com/video/${vimeoId}?muted=1&autoplay=${autoplay ? 1 : 0}`;
      iframe.setAttribute("allow", "autoplay; fullscreen");
      iframe.setAttribute("allowfullscreen", "");
      iframe.style.width = "100%";
      iframe.style.height = "100%";
      mainVideoContainer.appendChild(iframe);

      vimeoPlayer = new Vimeo.Player(iframe);
    }

    highlightThumbnail(index);
  }

  function updateMainVideo(index) {
    currentIndex = index;
    loadVideoPlayer(index, true);
  }

  function highlightThumbnail(index) {
    thumbnails.forEach((thumb, i) => {
      thumb.classList.toggle("active-thumb", i === index);
    });
  }

  function prevVideo() {
    currentIndex = (currentIndex - 1 + videoLinks.length) % videoLinks.length;
    updateMainVideo(currentIndex);
  }

  function nextVideo() {
    currentIndex = (currentIndex + 1) % videoLinks.length;
    updateMainVideo(currentIndex);
  }

  videoLinks.forEach((link, index) => {
    const thumb = document.createElement("img");
    thumb.alt = `Video ${index + 1}`;
    thumb.className = "thumb-img";
    thumbnails.push(thumb);
    thumbnailRow.appendChild(thumb);

    if (link.includes("youtube") || link.includes("youtu.be")) {
      thumb.src = getYouTubeThumbnail(link);
    } else {
      thumb.src = getVimeoThumbnail(link);
    }

    thumb.addEventListener("click", () => {
      updateMainVideo(index);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (!hasAutoplayedFirst) {
          hasAutoplayedFirst = true;
          loadVideoPlayer(currentIndex, true);
        } else {
          if (currentPlatform === "youtube" && youTubePlayer?.playVideo) {
            youTubePlayer.playVideo();
          } else if (currentPlatform === "vimeo" && vimeoPlayer?.play) {
            vimeoPlayer.play();
          }
        }
      } else {
        if (currentPlatform === "youtube" && youTubePlayer?.pauseVideo) {
          youTubePlayer.pauseVideo();
        } else if (currentPlatform === "vimeo" && vimeoPlayer?.pause) {
          vimeoPlayer.pause();
        }
      }
    });
  }, { threshold: 0.5 });

  observer.observe(videoSection);

  loadVideoPlayer(currentIndex, false);

  window.onYouTubeIframeAPIReady = () => {
    // Placeholder for YouTube callback
  };
}
// Videos Section - end
