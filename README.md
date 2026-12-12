# 🌸 Net Status — Anime Edition

\<p align="center">   An anime-inspired internet status monitor that runs entirely in your browser.   \<br>   Monitor your connection, test your network speed, and personalize every connection status with your own images. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)" alt="HTML5">   \<img src="[https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)" alt="CSS3">   \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" alt="JavaScript">   \<img src="[https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white](https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge\&logo=cloudflare\&logoColor=white)" alt="Cloudflare"> \</p>

---

## 🖼️ Preview

\<!-- Replace with your actual screenshot -->

\<p align="center">
&#x20; \<img src="screenshots/dashboard.png" alt="Net Status Dashboard" width="90%">
\</p>

## ✨ Features

| Feature              | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| 📡 Live Monitoring   | Automatically refreshes Ping and Jitter every 5 seconds.                     |
| ⚡ Speed Test         | Measures Download and Upload speeds with an animated gauge.                  |
| 📊 Connection Status | Four dynamic statuses: Offline, Weak, Okay, and Excellent.                   |
| 🖼️ Custom Galleries | Upload images for each status using click or drag and drop.                  |
| 🔀 Random Images     | Displays a random image when the status changes or a test finishes.          |
| 🔒 Private Storage   | Images are stored locally in your browser using IndexedDB.                   |
| 🌸 Anime Interface   | Starry skies, falling sakura petals, glowing effects, and animated elements. |
| 🌐 Bilingual UI      | Switch between English and Persian with automatic LTR/RTL layout.            |
| 🎨 Custom Scrollbar  | A gradient scrollbar matching the visual theme.                              |

## 🚀 Getting Started

Getting started is simple — no installation or build tools required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Yusef0011/NetStatus.git
   ```

2. Open the project folder.

3. Launch `index.html` in a modern browser.

4. Press **Start Speed Test** and enjoy!

### 📁 Project Structure

```text
NetStatus/
├── index.html
├── style.css
└── script.js
```

### 🌍 GitHub Pages

You can also host the project for free using GitHub Pages:

1. Open your repository's **Settings**.
2. Navigate to **Pages**.
3. Select the `main` branch.
4. Choose the root folder (`/`).
5. Save your settings.

Your dashboard will be available online once GitHub Pages finishes deploying.

## 📊 Connection Status

The dashboard classifies your connection based on Ping and Download speed.

| Status       | Condition                                        |
| ------------ | ------------------------------------------------ |
| 🟢 Excellent | Download ≥ 20 Mbps and Ping < 90 ms              |
| 🔵 Okay      | Download ≥ 5 Mbps and Ping < 220 ms              |
| 🟠 Weak      | Anything slower                                  |
| 🔴 Offline   | No connection or the test server did not respond |

## 🖼️ Personalize Your Dashboard

Make the dashboard your own!

- Scroll down to the image gallery.
- Choose a connection status.
- Upload one or more images.
- Use drag and drop or the file picker.

Whenever the connection status changes or a speed test finishes, a random image from that status gallery will appear.

**Your images stay private.** They are stored in your browser and are never uploaded to an external server.

If a status has no custom images, the dashboard displays a glowing animated icon instead.

## ⚙️ Configuration

The speed test server can be configured in `script.js`:

```javascript
const BASE = 'https://speed.cloudflare.com';
```

This server is used for Download and Upload measurements.

If the server is unavailable on your network, you can replace it with another server that provides compatible `/__down` and `/__up` endpoints.

Ping candidates are defined in `PING_TARGETS`. The application tests the available candidates and selects the fastest one.

## 📏 About Ping Accuracy

Browsers cannot directly send ICMP or UDP packets through the standard Fetch API. Therefore, this project measures latency using small HTTPS requests.

The Ping test:

- Checks multiple server candidates.
- Uses multiple samples to estimate latency.
- Selects the fastest candidate.
- Measures response time using browser performance timing.

**Note:** Browser-based latency measurements are not identical to traditional ICMP Ping or in-game network measurements. Results can vary depending on the browser, server, and network conditions.

## 🛠️ Built With

- **HTML5** — Page structure.
- **CSS3** — Styling, animations, and responsive layout.
- **Vanilla JavaScript** — Application logic and network tests.
- **Fetch API** — Ping and Download measurements.
- **XMLHttpRequest** — Upload progress tracking.
- **IndexedDB** — Local image storage.
- **SVG** — Lightweight vector icons.

## 🌐 Browser Support

Works in recent versions of:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

The connection type indicator uses the Network Information API, which is primarily supported by Chromium-based browsers.

## 🤝 Contributing

Ideas, suggestions, and contributions are welcome!

Some possible future improvements:

- Additional language support.
- Speed test history and statistics.
- Sound effects for connection status changes.
- Light theme.
- More customization options.

Feel free to open an issue or submit a pull request.

## 📄 License

This project is released under the **MIT License**.

You are free to use, modify, and distribute it while keeping the original license notice.

---

\<p align="center">
&#x20; Made with ❤️ by \<strong>P O L M A X\</strong>
&#x20; \<br>
&#x20; \<sub>🌸 Stay connected. Stay creative.\</sub>
\</p>
