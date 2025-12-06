// App State
const state = {
    duration: 25, // minutes
    timeLeft: 25 * 60, // seconds
    timerId: null,
    isActive: false,
    dailyStats: {
        minutes: 0,
        sessions: 0
    }
};

// DOM Elements
const views = {
    dashboard: document.getElementById('dashboard'),
    activeSession: document.getElementById('active-session'),
    result: document.getElementById('result-view')
};

const elements = {
    dailyFocusTime: document.getElementById('daily-focus-time'),
    dailySessions: document.getElementById('daily-sessions'),
    durationBtns: document.querySelectorAll('.duration-btn'),
    startBtn: document.getElementById('start-btn'),
    giveUpBtn: document.getElementById('give-up-btn'),
    homeBtn: document.getElementById('home-btn'),
    timeRemaining: document.getElementById('time-remaining'),
    progressRing: document.querySelector('.progress-ring__circle'),
    statusText: document.querySelector('.status-text'),
    resultTitle: document.getElementById('result-title'),
    resultMessage: document.getElementById('result-message'),
    resultIcon: document.getElementById('result-icon')
};

// Constants
const CIRCLE_RADIUS = 120;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

// Initialization
function init() {
    loadStats();
    setupEventListeners();
    setupCircle();
    updateDashboardUI();
}

function setupCircle() {
    elements.progressRing.style.strokeDasharray = `${CIRCLE_CIRCUMFERENCE} ${CIRCLE_CIRCUMFERENCE}`;
    elements.progressRing.style.strokeDashoffset = 0;
}

function setProgress(percent) {
    const offset = CIRCLE_CIRCUMFERENCE - (percent / 100) * CIRCLE_CIRCUMFERENCE;
    elements.progressRing.style.strokeDashoffset = offset;
}

function setupEventListeners() {
    // Duration Selection
    elements.durationBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            elements.durationBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            state.duration = parseInt(e.target.dataset.time);
            updateTimeDisplay(state.duration * 60);
        });
    });

    // Navigation
    elements.startBtn.addEventListener('click', startSession);
    elements.giveUpBtn.addEventListener('click', () => endSession(false, "You gave up!"));
    elements.homeBtn.addEventListener('click', showDashboard);

    // Distraction Detection
    document.addEventListener('visibilitychange', handleVisibilityChange);
}

// Logic
function startSession() {
    state.isActive = true;
    state.timeLeft = state.duration * 60;
    
    switchView('activeSession');
    updateTimeDisplay(state.timeLeft);
    elements.statusText.textContent = "Stay Focused";
    
    // Start Timer
    state.timerId = setInterval(() => {
        state.timeLeft--;
        updateTimeDisplay(state.timeLeft);
        const progress = (state.timeLeft / (state.duration * 60)) * 100;
        setProgress(progress);

        if (state.timeLeft <= 0) {
            endSession(true, "Session Complete!");
        }
    }, 1000);
}

function handleVisibilityChange() {
    if (state.isActive && document.hidden) {
        // User switched apps
        endSession(false, "Distraction Detected!");
    }
}

function endSession(success, message) {
    clearInterval(state.timerId);
    state.isActive = false;

    if (success) {
        state.dailyStats.minutes += state.duration;
        state.dailyStats.sessions += 1;
        saveStats();
        
        elements.resultTitle.textContent = "Well Done!";
        elements.resultIcon.textContent = "🎉";
        elements.resultMessage.textContent = `You focused for ${state.duration} minutes.`;
        elements.resultTitle.style.color = "var(--success-color)";
    } else {
        elements.resultTitle.textContent = "Session Failed";
        elements.resultIcon.textContent = "⚠️";
        elements.resultMessage.textContent = message || "You left the app.";
        elements.resultTitle.style.color = "var(--danger-color)";
    }

    switchView('result');
}

function updateTimeDisplay(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    elements.timeRemaining.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

// View Management
function switchView(viewName) {
    Object.values(views).forEach(el => {
        el.classList.remove('active');
        el.classList.add('hidden'); // Ensure hard hide
        setTimeout(() => el.classList.remove('hidden'), 310); // Wait for transiton
    });

    // Need to handle display none removal before opacity transition
    const target = views[viewName];
    target.classList.remove('hidden');
    // Small timeout to allow browser to render block before adding active class (opacity)
    requestAnimationFrame(() => {
        target.classList.add('active');
    });
}

function showDashboard() {
    updateDashboardUI();
    switchView('dashboard');
}

// Storage
function loadStats() {
    const stored = localStorage.getItem('focusFlowStats');
    if (stored) {
        state.dailyStats = JSON.parse(stored);
        // Basic check to reset daily stats if needed (omitted for MVP simplicity: just persistent total for now)
    }
}

function saveStats() {
    localStorage.setItem('focusFlowStats', JSON.stringify(state.dailyStats));
}

function updateDashboardUI() {
    elements.dailyFocusTime.textContent = `${state.dailyStats.minutes}m`;
    elements.dailySessions.textContent = state.dailyStats.sessions;
}

// Bootstrap
init();
