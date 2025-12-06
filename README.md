# Focus Flow 🧘

> **Disconnect to Reconnect.**  
> A premium Progressive Web App (PWA) designed to help you regain focus and reduce screen-time distractions through gamified sessions.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Status](https://img.shields.io/badge/Status-Active-success.svg)]()
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-blue)]()

---

## 🌟 Features

- **🎯 Focus Mode**: Strict sessions that detect when you switch tabs or leave the app.
- **🚫 Distraction Penalty**: Leaving the app during a session counts as a failure.
- **📱 PWA Installable**: Works offline and installs like a native app on iOS & Android.
- **🎨 Premium UI**: Dark mode, glassmorphism aesthetics, and smooth SVG animations.
- **📊 Stats Tracking**: Persist your daily focus minutes and session counts.

## 🏗 Architecture

This project is built with Vanilla JavaScript using a **Model-View-Controller (MVC)** architecture to ensure scalability and maintainability.

```mermaid
graph TD
    User((User)) -->|Interacts| View
    View -->|User Events| Controller
    Controller -->|Updates State| Model
    Model -->|State Change| Controller
    Controller -->|Updates DOM| View
```

- **Model**: Manages application state (`duration`, `stats`, `timer`).
- **View**: Handles DOM manipulation, animations, and transitions.
- **Controller**: Business logic, event binding, and visibility detection.

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Safari, Edge).
- Optional: Python (for local server).

### Installation (Local)

1. Clone the repository:
   ```bash
   git clone https://github.com/WinnieLineer/focus-flow.git
   ```
2. Navigate to the project directory:
   ```bash
   cd focus-flow
   ```
3. Start a local server:
   ```bash
   python3 -m http.server 8000
   ```
4. Open `http://localhost:8000` in your browser.

## 🛠 Deployment & CI/CD

This project is automatically deployed to **GitHub Pages** using GitHub Actions.

- **Workflow**: `.github/workflows/deploy.yml`
- **Trigger**: Push to `main` branch.
- **Live Site**: [https://winnie-lin.space](https://winnie-lin.space)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Created by [Winnie Lin](https://github.com/WinnieLineer)*
