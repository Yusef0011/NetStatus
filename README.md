# 🌸 Net Status

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)

---

## 🖼️ Preview

![Net Status Dashboard](screenshots/dashboard.png)

## ✨ Features

- 📡 **Live Monitoring** — Automatically updates Ping information every 5 seconds.
- ⚡ **Speed Test** — Measures Download and Upload speeds with an animated gauge.
- 📊 **Connection Status** — Four dynamic states: Offline, Weak, Okay, and Excellent.
- 📶 **Ping & Jitter** — Measures latency and connection stability.
- 🖼️ **Custom Galleries** — Upload personal images for each connection status.
- 🔀 **Random Images** — Automatically displays images based on connection status.
- 🔒 **Local Storage** — Saves uploaded images in your browser using IndexedDB.
- 🌸 **Anime Interface** — Animated backgrounds, sakura petals, glowing effects, and visual details.
- 🌐 **Bilingual UI** — Switch between Persian and English with automatic RTL/LTR layout.
- 🎨 **Custom Scrollbar** — A gradient scrollbar matching the visual theme.

## 🚀 Getting Started

No installation or build tools required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Yusef0011/NetStatus.git
   ```

2. Open the project folder.
3. Launch `index.html` in your browser.
4. Click **Start Speed Test** and enjoy!

### 📁 Project Structure

```text
NetStatus/
├── index.html
├── style.css
└── script.js
```

## 🌍 GitHub Pages

You can host Net Status for free using GitHub Pages:

1. Open your repository's **Settings**.
2. Navigate to **Pages**.
3. Select the `main` branch.
4. Choose the root folder (`/`).
5. Save your settings.

Your dashboard will be available online after deployment.

## 📊 Connection Status

The dashboard classifies your connection based on Ping and Download speed.

| Status | Condition |
|---|---|
| 🟢 Excellent | Download ≥ 20 Mbps and Ping < 90 ms |
| 🔵 Okay | Download ≥ 5 Mbps and Ping < 220 ms |
| 🟠 Weak | Connection does not meet the conditions above |
| 🔴 Offline | No connection or no response from the test server |

## 🖼️ Personalize Your Dashboard

Make the dashboard your own!

1. Navigate to the image gallery.
2. Select a connection status.
3. Upload images using the file picker or drag and drop.
4. Your images will be saved locally in your browser.

When the connection status changes or a speed test finishes, a random image from that status gallery can appear.

**Privacy:** Uploaded images are stored locally using IndexedDB and are not uploaded to an external server.

## ⚙️ Configuration

The speed test server can be configured in `script.js`:

```javascript
const BASE = 'https://speed.cloudflare.com';
```

This server is used for Download and Upload measurements.

Ping candidates are defined separately in `PING_TARGETS`.

## 📏 About Ping & Jitter

Net Status measures latency using HTTPS requests because standard browser APIs cannot directly send ICMP or UDP packets.

The Ping test:

- Checks multiple server candidates.
- Uses multiple samples to estimate latency.
- Selects the fastest available candidate.
- Measures response time using browser performance timing.

**Jitter** represents the variation between consecutive Ping measurements.

> Browser-based measurements are not identical to traditional ICMP Ping or in-game network latency. Results may vary depending on your browser, network, and selected server.

## 🛠️ Built With

- **HTML5** — Page structure.
- **CSS3** — Styling, animations, and responsive layout.
- **Vanilla JavaScript** — Application logic and network tests.
- **Fetch API** — Ping and Download measurements.
- **XMLHttpRequest** — Upload measurements.
- **IndexedDB** — Local image storage.

## 🌐 Browser Support

Designed for modern browsers:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

Some connection information depends on browser API support and may not be available in every browser.

## 🤝 Contributing

Suggestions, bug reports, and contributions are welcome!

Feel free to open an issue or submit a pull request.

## 📄 License

This project is released under the **MIT License**.

You are free to use, modify, and distribute the project under the terms of the license.

---

## 👨‍💻 Author

**P O L M A X**

Made with ❤️

