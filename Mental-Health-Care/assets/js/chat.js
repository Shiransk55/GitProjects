// Pure UI/UX MindCare Chatbot engine (static GitHub Pages compatible)
const HISTORY_KEY = 'mindcare_chat_history';
const SESSION_KEY = 'mindcare_current_user';

let conversationHistory = [];
let isTyping = false;
let cameraStream = null;
let captureInterval = null;
let isCameraActive = false;
let isCapturing = false;
let lastPromptTime = 0;

const SUICIDE_RE = /\b(suicide|kill myself|end (?:it|my life)|hurt myself|self[- ]?harm|going to die|want to die|better off dead|no reason to live|life is over|can'?t live (?:anymore|like this)|don'?t want to live|end it all|take my own life)\b/i;
const ANXIETY_RE = /\b(anxious|anxiety|panic(?: attack)?|nervous|overwhelmed|racing thoughts|on edge|restless|tense|heart racing|can'?t breathe|short of breath|stress|stressed|sleep|insomnia)\b/i;
const DEPRESSION_RE = /\b(depressed|depression|hopeless|worthless|empty|numb|exhausted|no energy|can'?t get out of bed|lost interest|nothing matters|sad all the time|no motivation|sad|lonely)\b/i;
const NEGATION_RE = /\b(no|not|never|don'?t|doesn'?t|isn'?t|ain'?t|without)\b.*\b(suicidal|suicide|depressed|anxious|panic|self[- ]?harm|kill myself)\b/i;

const DEPRESSION_QUOTES = [
    'You are not alone 💙',
    "It's okay to not be okay 🌧️",
    'One step at a time 🌱',
    'You matter more than you know 💜',
    'This too shall pass 🌤️'
];

const EMOTION_YOUTUBE_LINKS = {
    sad: [
        'https://www.youtube.com/watch?v=39ColarOWKo',
        'https://www.youtube.com/watch?v=gcUHp8Wm7D0',
        'https://www.youtube.com/watch?v=PRAMFqh49b0'
    ],
    fear: [
        'https://www.youtube.com/watch?v=1ZYbU82GVz4&list=RD1ZYbU82GVz4&start_radio=1',
        'https://www.youtube.com/watch?v=WKGEgtqKpBo&list=RD1ZYbU82GVz4&index=6'
    ],
    happy: [
        'https://www.youtube.com/watch?v=SuqAsE2NgIQ&list=RDSuqAsE2NgIQ&start_radio=1'
    ],
    angry: [
        'https://www.youtube.com/watch?v=kEvTlSBg8cs&list=RDkEvTlSBg8cs&start_radio=1'
    ],
    neutral: [
        'https://www.youtube.com/watch?v=X_4EJZ4aors'
    ]
};

const DEMO_EMOTIONS = ['neutral', 'calm', 'happy', 'sad', 'fear'];

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function randomFrom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function simulateChatResponse(userMessage) {
    const text = userMessage.trim();
    const low = text.toLowerCase();
    const hasNegation = NEGATION_RE.test(low);

    if (SUICIDE_RE.test(low) && !hasNegation) {
        return {
            sentiment: 'SUICIDE',
            messages: [
                "I'm really glad you reached out. You don't have to carry this alone—please consider contacting a trusted person or a local crisis helpline right away. If you're in immediate danger, please call emergency services.",
                'Breathing 🌬️'
            ],
            youtubeUrl: randomFrom(EMOTION_YOUTUBE_LINKS.sad),
            emergency: true
        };
    }

    if (ANXIETY_RE.test(low) && !hasNegation) {
        return {
            sentiment: 'ANXIETY',
            messages: [
                "It sounds like things feel heavy and overwhelming right now. Let's slow down together: try taking a slow breath in for 4 seconds, holding for 4, and exhaling for 6. What feels most pressing on your mind?",
                'Breathing 🌬️'
            ],
            youtubeUrl: randomFrom(EMOTION_YOUTUBE_LINKS.fear),
            emergency: false
        };
    }

    if (DEPRESSION_RE.test(low) && !hasNegation) {
        return {
            sentiment: 'DEPRESSION',
            messages: [
                "Thank you for sharing how you're feeling. Carrying low energy or sadness can be exhausting, and it's okay to take things gently right now. Would you like to talk through what's been weighing on you?",
                randomFrom(DEPRESSION_QUOTES)
            ],
            youtubeUrl: randomFrom(EMOTION_YOUTUBE_LINKS.sad),
            emergency: false
        };
    }

    if (/\b(hi|hello|hey|good morning|good afternoon|good evening|how are you|thanks|thank you)\b/i.test(low)) {
        return {
            sentiment: 'NORMAL',
            messages: [
                "Hello! I'm MindCare, your wellness companion. How are you feeling today? Feel free to share whatever is on your mind."
            ],
            youtubeUrl: '',
            emergency: false
        };
    }

    return {
        sentiment: 'NORMAL',
        messages: [
            "I hear you, and I'm here to listen without judgment. Tell me a bit more about what's been on your mind lately so we can work through it together."
        ],
        youtubeUrl: '',
        emergency: false
    };
}

function buildYoutubeMarkup(url) {
    return `Here's a video that might help you:<br>
        <a href="${url}" target="_blank" rel="noopener noreferrer" class="youtube-btn">
            <i class="fab fa-youtube"></i> Watch on YouTube
        </a>`;
}

function saveHistory() {
    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(conversationHistory));
    } catch {
        // Ignore storage quota issues in demo mode
    }
}

function loadHistory() {
    try {
        const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
        if (!Array.isArray(saved) || saved.length === 0) return;

        conversationHistory = saved;
        const welcome = document.querySelector('.welcome-section');
        if (welcome) welcome.style.display = 'none';

        saved.forEach((item) => {
            renderMessageElement(item.content, item.role, item.time, Boolean(item.isHtml));
        });

        hideSuggestions();
        scrollToBottom();
    } catch {
        conversationHistory = [];
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const input = document.getElementById('messageInput');
    const clearBtn = document.getElementById('clearChatBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const userBadge = document.getElementById('activeUserName');

    try {
        const currentUser = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
        if (currentUser && userBadge) {
            userBadge.textContent = `Always here to listen • ${currentUser.username || currentUser.full_name || 'Guest'}`;
        }
    } catch {
        // Ignore malformed session
    }

    loadHistory();
    if (input) input.focus();

    if (input) {
        input.addEventListener('focus', function () {
            const welcome = document.querySelector('.welcome-section');
            if (welcome) welcome.style.display = 'none';
            setTimeout(scrollToBottom, 300);
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', function () {
            conversationHistory = [];
            localStorage.removeItem(HISTORY_KEY);
            const messagesContainer = document.getElementById('chatMessages');
            messagesContainer.querySelectorAll('.message').forEach((node) => node.remove());
            const welcome = document.querySelector('.welcome-section');
            if (welcome) welcome.style.display = 'block';
            const suggestions = document.getElementById('suggestionContainer');
            if (suggestions) suggestions.style.display = 'block';
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
            localStorage.removeItem(SESSION_KEY);
        });
    }

    if (window.visualViewport) {
        const chatContainer = document.querySelector('.chat-container');
        window.visualViewport.addEventListener('resize', () => {
            chatContainer.style.height = `${window.visualViewport.height}px`;
            window.scrollTo(0, 0);
            scrollToBottom();
        });
        window.visualViewport.addEventListener('scroll', () => {
            if (window.visualViewport.offsetTop > 0) {
                window.scrollTo(0, 0);
            }
        });
    }

    setupKeyboardDetection();
});

function setupKeyboardDetection() {
    const messageInput = document.getElementById('messageInput');
    const suggestionContainer = document.getElementById('suggestionContainer');
    if (!messageInput) return;

    messageInput.addEventListener('focus', function () {
        document.body.classList.add('keyboard-open');
        if (suggestionContainer) suggestionContainer.style.display = 'none';
        setTimeout(scrollToBottom, 100);
    });

    messageInput.addEventListener('blur', function () {
        document.body.classList.remove('keyboard-open');
        if (suggestionContainer && conversationHistory.length === 0) {
            suggestionContainer.style.display = 'block';
        }
    });

    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', function () {
            if (window.visualViewport.height < window.screen.height * 0.7) {
                document.body.classList.add('keyboard-open');
                if (suggestionContainer) suggestionContainer.style.display = 'none';
            } else {
                document.body.classList.remove('keyboard-open');
                if (suggestionContainer && conversationHistory.length === 0) {
                    suggestionContainer.style.display = 'block';
                }
            }
            scrollToBottom();
        });
    }
}

function scrollToBottom() {
    const messagesContainer = document.getElementById('chatMessages');
    if (messagesContainer) {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();

    if (!message || isTyping) return;

    lastPromptTime = Date.now();
    addMessage(message, 'user', false);

    input.value = '';
    autoResize(input);
    hideSuggestions();
    input.focus();
    showTyping();

    setTimeout(() => {
        const result = simulateChatResponse(message);
        hideTyping();

        result.messages.forEach((msg) => {
            addMessage(msg, 'bot', false);
        });

        if (result.youtubeUrl) {
            addMessage(buildYoutubeMarkup(result.youtubeUrl), 'bot', true);
        }

        if (result.emergency) {
            showEmergencyBanner();
        }

        scrollToBottom();
        input.focus();
    }, 650);
}

function addMessage(content, sender, isHtml = false) {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    conversationHistory.push({ role: sender, content, time: currentTime, isHtml });
    saveHistory();
    renderMessageElement(content, sender, currentTime, isHtml);

    const welcomeMsg = document.querySelector('.welcome-section');
    if (welcomeMsg && conversationHistory.length > 0) {
        welcomeMsg.style.display = 'none';
    }
}

function renderMessageElement(content, sender, timeStr, isHtml) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;

    const safeBody = isHtml ? content : escapeHtml(content);

    messageDiv.innerHTML = `
        <div class="message-avatar ${sender}-avatar">
            <i class="fas ${sender === 'user' ? 'fa-user' : 'fa-robot'}"></i>
        </div>
        <div class="message-content">
            <div class="message-bubble">${safeBody}</div>
            <div class="message-time">${escapeHtml(timeStr)}</div>
        </div>
    `;

    messagesContainer.appendChild(messageDiv);
}

function showTyping() {
    isTyping = true;
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) typingIndicator.style.display = 'block';
    scrollToBottom();
}

function hideTyping() {
    isTyping = false;
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) typingIndicator.style.display = 'none';
}

function showEmergencyBanner() {
    const banner = document.getElementById('emergencyBanner');
    if (!banner) return;
    banner.style.display = 'block';
    setTimeout(() => {
        banner.style.display = 'none';
    }, 15000);
}

function hideSuggestions() {
    const suggestions = document.getElementById('suggestionContainer');
    if (suggestions && conversationHistory.length > 0) {
        suggestions.style.display = 'none';
    }
}

function sendSuggestion(text) {
    const input = document.getElementById('messageInput');
    if (!input) return;
    input.value = text;
    sendMessage();
}

function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

function autoResize(textarea) {
    textarea.style.height = 'auto';
    const newHeight = Math.min(textarea.scrollHeight, 100);
    textarea.style.height = `${newHeight}px`;
    scrollToBottom();
}

async function toggleCamera() {
    const cameraBtn = document.getElementById('cameraBtn');
    const video = document.getElementById('cameraPreview');
    const label = document.getElementById('emotionLabel');

    if (!isCameraActive) {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            alert('Camera API is not supported in this browser or context.');
            return;
        }
        try {
            cameraStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'user',
                    width: { ideal: 640 },
                    height: { ideal: 480 }
                }
            });

            video.srcObject = cameraStream;
            video.style.display = 'block';
            label.style.display = 'block';
            label.textContent = 'Emotion: neutral (UI)';
            isCameraActive = true;
            cameraBtn.innerHTML = '<i class="fas fa-video-slash"></i>';
            cameraBtn.style.background = 'var(--danger-gradient)';

            lastPromptTime = Date.now();
            captureInterval = setInterval(captureEmotionPreview, 5000);
        } catch (err) {
            console.error('Camera error:', err);
            alert('Unable to access camera. Please check permissions.');
        }
    } else {
        if (cameraStream) {
            cameraStream.getTracks().forEach((track) => track.stop());
            cameraStream = null;
        }

        video.style.display = 'none';
        label.style.display = 'none';
        isCameraActive = false;
        cameraBtn.innerHTML = '<i class="fas fa-camera"></i>';
        cameraBtn.style.background = 'var(--secondary-gradient)';

        if (captureInterval) {
            clearInterval(captureInterval);
            captureInterval = null;
        }
    }
}

function captureEmotionPreview() {
    if (isCapturing || !isCameraActive) return;
    isCapturing = true;

    try {
        const video = document.getElementById('cameraPreview');
        const canvas = document.getElementById('cameraCanvas');
        const label = document.getElementById('emotionLabel');

        if (!video.videoWidth || !video.videoHeight) return;

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);

        const simulatedEmotion = randomFrom(DEMO_EMOTIONS);
        label.textContent = `Emotion: ${simulatedEmotion}`;
    } finally {
        isCapturing = false;
    }
}
