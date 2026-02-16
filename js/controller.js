import { Model } from './model.js';
import { View } from './view.js';

class Controller {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Initialize UI
        this.view.renderStats(this.model.getStats());
        // Set initial custom input value matches model default
        this.view.elements.inputs.custom.value = this.model.state.duration;
        this.view.renderTime(this.model.state.duration * 60);

        // Initialize Music Toggle State
        this.view.updateMusicToggle(this.model.state.isMusicEnabled);

        // Bind Events
        this.view.bindCustomInput(this.handleDurationChange.bind(this));
        this.view.bindPresets(this.handleDurationChange.bind(this));
        this.view.bindMusicToggle(this.handleMusicToggle.bind(this)); // New
        this.view.bindStart(this.handleStart.bind(this));
        this.view.bindGiveUp(this.handleGiveUp.bind(this));
        this.view.bindHome(this.handleHome.bind(this));

        // System Events
        document.addEventListener('visibilitychange', this.handleVisibilityChange.bind(this));
    }

    handleDurationChange(minutes) {
        this.model.setDuration(minutes);
        this.view.renderTime(minutes * 60);
    }

    handleMusicToggle(isEnabled) {
        this.model.toggleMusic(isEnabled);
    }

    handleStart() {
        this.view.switchView('activeSession');
        // Small delay to ensure view transition doesn't look janky with immediate tick
        this.view.renderTime(this.model.state.duration * 60);
        
        if (this.model.state.isMusicEnabled) {
            this.view.playMusic();
        }

        this.model.startTimer(
            (timeLeft, progress) => {
                this.view.renderTime(timeLeft);
                this.view.renderProgress(progress);
            }, 
            (success) => {
                this.handleSessionEnd(success);
            }
        );
    }

    handleGiveUp() {
        this.model.stopTimer();
        this.handleSessionEnd(false, "You gave up!");
    }

    handleSessionEnd(success, message) {
        this.view.stopMusic(); // Stop music when session ends
        this.view.showResult(success, message, this.model.state.duration);
        if(success) {
             this.view.renderStats(this.model.getStats());
        }
    }

    handleHome() {
        this.view.switchView('dashboard');
        // Reset timer display
        this.view.renderTime(this.model.state.duration * 60);
        this.view.renderProgress(0); // empty ring
    }

    handleVisibilityChange() {
        if (this.model.state.isActive && document.hidden) {
            this.model.stopTimer();
            this.handleSessionEnd(false, "Distraction Detected!");
        }
    }
}

const app = new Controller(new Model(), new View());
