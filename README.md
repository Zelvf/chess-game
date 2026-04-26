# ♔ Royal Chess

**Royal Chess** is a premium, feature-rich chess experience designed for both casual players and chess enthusiasts. It offers a beautiful, responsive interface with multiple visual themes, a powerful AI opponent, and cross-platform support.

![Royal Chess Icon](icons/icon-192.png)

## ✨ Features

-   **Multiple Game Modes:**
    -   **Player vs Player (PvP):** Play against a friend on the same device.
    -   **Play vs AI (PvA):** Challenge an intelligent AI with 4 difficulty levels: *Beginner, Intermediate, Advanced, and Master*.
    -   **Analysis Mode:** Explore positions and moves without the pressure of a game.
-   **8 Stunning Visual Skins:** Choose from 8 meticulously crafted board and piece themes to suit your style (Classic Wood, Dark Mode, Neon, etc.).
-   **Full Chess Rules:** Supports castling, en passant, pawn promotion, and draw by threefold repetition or the 50-move rule.
-   **Comprehensive Controls:**
    -   **Time Controls:** Blitz (3+2, 5+0), Rapid (10+0, 15+10), and Classical (30+0) or Unlimited time.
    -   **Undo/Redo:** Mistaken move? No problem.
    -   **Board Flipping:** View the game from either side.
    -   **Move History:** Keep track of every move made during the game.
-   **Cross-Platform:**
    -   **Web/PWA:** Install it as a Progressive Web App for an app-like experience on any device.
    -   **Mobile:** Ready for Android via Capacitor.
    -   **Desktop:** Electron support for Windows (Portable and Installer).
-   **Immersive Experience:** Includes sound effects, win animations (confetti), and a sleek, modern UI.

## 🚀 Getting Started

### Web
Simply open `index.html` in any modern web browser. To use it as a PWA, serve the project through a web server (like `live-server` or `npx serve`) and "Install" it from your browser's address bar.

### Desktop (Electron)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run in development mode:
   ```bash
   npm run electron
   ```
3. Build for Windows:
   ```bash
   npm run dist
   ```

### Mobile (Android)
1. Sync Capacitor with Android:
   ```bash
   npm run cap:sync
   ```
2. Open the project in Android Studio:
   ```bash
   npm run cap:open
   ```

## 🛠️ Built With

-   **HTML5 & CSS3:** For the structure and stunning visual design.
-   **Vanilla JavaScript:** Powering the game logic, AI, and animations.
-   **[Capacitor](https://capacitorjs.com/):** For seamless Android integration.
-   **[Electron](https://www.electronjs.org/):** For desktop application support.

## 📄 License

This project is licensed under the MIT License - see the `package.json` file for details.

---
Created with ❤️ by **Zelvf**
