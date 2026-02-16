export class View {
    constructor() {
        this.elements = {
            views: {
                dashboard: document.getElementById('dashboard'),
                activeSession: document.getElementById('active-session'),
                result: document.getElementById('result-view')
            },
            stats: {
                time: document.getElementById('daily-focus-time'),
                sessions: document.getElementById('daily-sessions')
            },
            inputs: {
                custom: document.getElementById('custom-minutes'),
                increase: document.getElementById('increase-time'),
                decrease: document.getElementById('decrease-time'),
                presets: document.querySelectorAll('.preset-btn'),
                music: document.getElementById('music-toggle')
            },
            audio: {
                music: document.getElementById('focus-music')
            },
            buttons: {
                start: document.getElementById('start-btn'),
                giveUp: document.getElementById('give-up-btn'),
                home: document.getElementById('home-btn')
            },
            timer: {
                display: document.getElementById('time-remaining'),
                ring: document.querySelector('.progress-ring__circle'),
                status: document.querySelector('.status-text')
            },
            result: {
                title: document.getElementById('result-title'),
                message: document.getElementById('result-message'),
                icon: document.getElementById('result-icon')
            }
        };

        this.CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 120; // r=120
        this.setupRing();
    }

    setupRing() {
        this.elements.timer.ring.style.strokeDasharray = `${this.CIRCLE_CIRCUMFERENCE} ${this.CIRCLE_CIRCUMFERENCE}`;
        this.elements.timer.ring.style.strokeDashoffset = 0;
    }

    bindCustomInput(handler) {
        this.elements.inputs.custom.addEventListener('change', (e) => {
            let val = parseInt(e.target.value);
            if (val < 1) val = 1;
            if (val > 180) val = 180;
            e.target.value = val;
            handler(val);
        });

        this.elements.inputs.increase.addEventListener('click', () => {
            let val = parseInt(this.elements.inputs.custom.value) + 5;
            if (val > 180) val = 180;
            this.elements.inputs.custom.value = val;
            handler(val);
        });

        this.elements.inputs.decrease.addEventListener('click', () => {
            let val = parseInt(this.elements.inputs.custom.value) - 5;
            if (val < 1) val = 1;
            this.elements.inputs.custom.value = val;
            handler(val);
        });
    }

    bindPresets(handler) {
        this.elements.inputs.presets.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const minutes = parseInt(e.target.dataset.time);
                this.elements.inputs.custom.value = minutes;
                handler(minutes);
            });
        });
    }

    bindMusicToggle(handler) {
        this.elements.inputs.music.addEventListener('change', (e) => {
            handler(e.target.checked);
        });
    }

    updateMusicToggle(isEnabled) {
        this.elements.inputs.music.checked = isEnabled;
    }

    playMusic() {
        this.elements.audio.music.currentTime = 0;
        this.elements.audio.music.play().catch(e => console.log("Audio play failed (user interaction needed first?)", e));
    }

    stopMusic() {
        this.elements.audio.music.pause();
        this.elements.audio.music.currentTime = 0;
    }

    bindStart(handler) {
        this.elements.buttons.start.addEventListener('click', handler);
    }

    bindGiveUp(handler) {
        this.elements.buttons.giveUp.addEventListener('click', handler);
    }

    bindHome(handler) {
        this.elements.buttons.home.addEventListener('click', handler);
    }

    renderTime(seconds) {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        this.elements.timer.display.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    renderProgress(percent) {
        const offset = this.CIRCLE_CIRCUMFERENCE - (percent / 100) * this.CIRCLE_CIRCUMFERENCE;
        this.elements.timer.ring.style.strokeDashoffset = offset;
    }

    renderStats(stats) {
        this.elements.stats.time.textContent = `${stats.minutes}m`;
        this.elements.stats.sessions.textContent = stats.sessions;
    }

    switchView(viewName) {
        // Prevent overlapping transitions from hiding the wrong thing
        const target = this.elements.views[viewName];
        
        Object.values(this.elements.views).forEach(el => {
            if (el === target) return; // Don't hide the new target
            el.classList.remove('active');
            setTimeout(() => {
                if (!el.classList.contains('active')) {
                    el.classList.add('hidden');
                }
            }, 310);
        });

        target.classList.remove('hidden');
        // Force reflow
        void target.offsetWidth; 
        target.classList.add('active');
    }

    showResult(success, message, duration) {
        if (success) {
            this.elements.result.title.textContent = "Flow Complete";
            this.elements.result.icon.textContent = "🎉";
            this.elements.result.message.textContent = `You stayed in flow for ${duration} minutes.`;
            this.elements.result.title.style.color = "var(--gradient-3)";
        } else {
            this.elements.result.title.textContent = "Flow Broken";
            this.elements.result.icon.textContent = "💔";
            this.elements.result.message.textContent = message;
            this.elements.result.title.style.color = "#ef4444";
        }
        this.switchView('result');
    }
}
