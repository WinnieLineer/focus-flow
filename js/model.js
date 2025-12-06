export class Model {
    constructor() {
        this.state = {
            duration: 25, // default minutes
            timeLeft: 25 * 60,
            timerId: null,
            isActive: false,
            dailyStats: {
                minutes: 0,
                sessions: 0
            }
        };
        this.loadStats();
    }

    setDuration(minutes) {
        this.state.duration = minutes;
        this.state.timeLeft = minutes * 60;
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
        this.saveStats();
    }

    loadStats() {
        const stored = localStorage.getItem('focusFlowStats');
        if (stored) {
            this.state.dailyStats = JSON.parse(stored);
        }
    }

    saveStats() {
        localStorage.setItem('focusFlowStats', JSON.stringify(this.state.dailyStats));
    }

    getStats() {
        return this.state.dailyStats;
    }
}
