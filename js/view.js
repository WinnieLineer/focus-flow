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
            buttons: {
                duration: document.querySelectorAll('.duration-btn'),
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

    bindDurationSelect(handler) {
        this.elements.buttons.duration.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.elements.buttons.duration.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                const minutes = parseInt(e.target.dataset.time);
                handler(minutes);
            });
        });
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
        Object.values(this.elements.views).forEach(el => {
            el.classList.remove('active');
            el.classList.add('hidden');
            setTimeout(() => el.classList.remove('hidden'), 310);
        });

        const target = this.elements.views[viewName];
        target.classList.remove('hidden');
        requestAnimationFrame(() => target.classList.add('active'));
    }

    showResult(success, message, duration) {
        if (success) {
            this.elements.result.title.textContent = "Well Done!";
            this.elements.result.icon.textContent = "🎉";
            this.elements.result.message.textContent = `You focused for ${duration} minutes.`;
            this.elements.result.title.style.color = "var(--success-color)";
        } else {
            this.elements.result.title.textContent = "Session Failed";
            this.elements.result.icon.textContent = "⚠️";
            this.elements.result.message.textContent = message;
            this.elements.result.title.style.color = "var(--danger-color)";
        }
        this.switchView('result');
    }
}
