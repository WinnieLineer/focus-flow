export class Model {
    constructor() {
        this.state = {
            duration: 25, // default minutes
            timeLeft: 25 * 60,
            timerId: null,
            isActive: false,
            isMusicEnabled: true,
            dailyStats: {
                minutes: 0,
                sessions: 0,
                lastActiveDate: new Date().toLocaleDateString()
            }
        };
        this.loadStats();
    }

    setDuration(minutes) {
        this.state.duration = minutes;
        this.state.timeLeft = minutes * 60;
    }

    toggleMusic(enabled) {
        this.state.isMusicEnabled = enabled;
        this.saveStats(); // Save preference
    }

    startTimer(tickCallback, endCallback) {
        if (this.state.isActive) return;
        
        this.state.isActive = true;
        this.state.timeLeft = this.state.duration * 60; // Reset to full duration start
        
        this.state.timerId = setInterval(() => {
            this.state.timeLeft--;
            tickCallback(this.state.timeLeft, this.getCurrentProgress());

            if (this.state.timeLeft <= 0) {
                this.stopTimer();
                this.updateStats();
                endCallback(true);
            }
        }, 1000);
    }

    stopTimer() {
        clearInterval(this.state.timerId);
        this.state.isActive = false;
        this.state.timerId = null;
    }

    getCurrentProgress() {
        return (this.state.timeLeft / (this.state.duration * 60)) * 100;
    }

    updateStats() {
        this.state.dailyStats.minutes += this.state.duration;
        this.state.dailyStats.sessions += 1;
        this.state.dailyStats.lastActiveDate = new Date().toLocaleDateString();
        this.saveStats();
    }

    loadStats() {
        const stored = localStorage.getItem('focusFlowStats');
        if (stored) {
            const parsed = JSON.parse(stored);
            const today = new Date().toLocaleDateString();

            // Check if it's a new day
            if (parsed.lastActiveDate !== today) {
                // Reset stats but keep preferences if we had them (though preferences are mixed here for now)
                // Actually, let's keep it simple: reset daily stats.
                // If we want to persist music preference separately, we should, but for now I'll bundle it or separate it.
                // The prompt asked to "remember user Focus Today & Sessions" which implies persistence.
                // It also implies resetting "Focus Today" tomorrow.
                // So I will reset minutes/sessions but keep music pref if it was there (it wasn't before).
                
                // Since this is a simple app, I'll just reset the counters.
                this.state.dailyStats = {
                    minutes: 0,
                    sessions: 0,
                    lastActiveDate: today
                };
            } else {
                this.state.dailyStats = parsed;
            }
        }
        
        // Load Music Preference handled separately or within same object?
        // Let's store music pref in a separate key to avoid daily reset wiping it
        const musicPref = localStorage.getItem('focusFlowMusic');
        if (musicPref !== null) {
            this.state.isMusicEnabled = JSON.parse(musicPref);
        }
    }

    saveStats() {
        localStorage.setItem('focusFlowStats', JSON.stringify(this.state.dailyStats));
        localStorage.setItem('focusFlowMusic', JSON.stringify(this.state.isMusicEnabled));
    }

    getStats() {
        return this.state.dailyStats;
    }
}
