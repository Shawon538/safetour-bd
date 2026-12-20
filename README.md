<div align="center">

  # SafeTour BD
  ### Smart Travel Weather, Safety & Atmospheric Companion for Bangladesh

  <p align="center">
    An interactive, cinematic web application providing real-time weather telemetry, travel suitability scoring, smart packing tools, photography timing, and emergency SOS/network guides across Bangladesh's districts and tourist destinations.
  </p>

  <!-- Live Demo & Tech Badges -->
  <p align="center">
    <a href="https://YOUR-VERCEL-LINK.vercel.app" target="_blank">
      <img src="https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo on Vercel" />
    </a>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/API-Open--Meteo-38BDF8?style=for-the-badge" alt="Open-Meteo API" />
  </p>

  <br />

  <!-- Hero Screenshot Placeholder -->
  <img src="./screenshots/hero-dashboard.png" alt="SafeTour BD Hero Dashboard" width="100%" style="border-radius: 12px;" />

</div>

---

## 📌 Project Overview

**SafeTour BD** goes beyond standard weather apps by combining **real-time meteorological data** with a **Cinematic Living Atmosphere Canvas**, a **Hybrid Bio-Acoustic Nature Audio Engine**, and a **Spatial HUD / Cyber-Glass UI**. Whether you are planning a trip to Sajek Valley, Cox's Bazar, Sundarbans, Sreemangal, Bandarban, or Tanguar Haor, SafeTour BD adapts its visuals, ambient soundscape, and travel advice to match your destination.

- **Live URL:** [https://safetour-bd.vercel.app](https://safetour-bd.vercel.app)
- **Target Audience:** Travelers, photographers, trekkers, and tour planners exploring Bangladesh.

---

## 📸 Screenshots & Interface Preview

| Live Weather & Smart Advisor | Packing Checklist & Photographer's Guide |
| :---: | :---: |
| <img src="./screenshots/weather-advisor.png" alt="Weather & Smart Advisor" width="100%" /> | <img src="./screenshots/packing-photography.png" alt="Packing & Photography Guide" width="100%" /> |

| SOS Helpline & Mobile Network Guide | Visual Forecast & Trend Graph |
| :---: | :---: |
| <img src="./screenshots/sos-network.png" alt="SOS & Network Guide" width="100%" /> | <img src="./screenshots/forecast-graph.png" alt="Visual Forecast Graph" width="100%" /> |



---

## ✨ Key Features

### 🌦️ 1. Real-Time Weather & Smart Travel Advisor
- Live temperature, feels-like temperature, rain probability, and Air Quality Index (AQI) powered by **Open-Meteo API**.
- **Travel Suitability Score** with dynamic status alerts tailored to weather conditions.
- **Visual Forecast & Trend Graph** built with **Chart.js** for clear hourly/daily tracking.

### 🎭 2. Cinematic Living Atmosphere Engine (HTML5 Canvas)
The background dynamically shifts based on the selected destination's terrain:
- **Hill / Mountain (পাহাড়):** Misty layered mountain ridges and drifting cloud sea.
- **Coastal / Beach (সমুদ্র):** Rolling white-foam waves, seagull silhouettes, and shimmering water reflections.
- **Forest (বন):** Glowing ambient fireflies drifting through a serene night forest.
- **Haor / River (হাওর ও নদী):** Calm water atmosphere with live rain particle alerts during wet weather.

### 🔊 3. Hybrid Nature Audio & Bio-Acoustic Synth Engine
- Combines HTML5 audio loops with a **Web Audio API Bio-Acoustic Synthesizer** (works seamlessly even without local MP3 files).
- **Theme-Specific Soundscapes & Soft Volume Caps:**
  - `Forest (Sundarbans)` (`0.25`): Pure, multi-species melodic birdsong with zero background wind noise.
  - `Hill` (`0.15`): Gentle mountain breeze.
  - `Beach` (`0.12`): Distant, calming ocean waves.
  - `Water / City` (`0.15`): Soft ambient backdrop.
- **Compact Glass Volume Control Pill:** Auto-expands on playback, remembers user-set volume across locations, and automatically switches to the mute icon (`🔇`) at `0`.

### 🧭 4. Actionable Travel Tools (Precision Grid Layout)
- **Smart Packing Checklist (60% Grid):** Interactive progress bar, check shimmer feedback, and checklist export support.
- **Photographer's Guide (40% Grid):** Golden Hour & Blue Hour insights matched in equal card height (`items-stretch`).
- **SOS Helpline & Mobile Network Guide (100% Full-Width):** Quick-access `999` emergency beacon button and 3 balanced info boxes detailing network coverage.

### 💎 5. Spatial HUD & Cyber-Glass UI
- Translucent glassmorphism cards (`rgba(15, 23, 42, 0.45)`, `backdrop-filter: blur(4px)`) with cursor-tracking radial spotlight glow.
- **Zero-Overlap Ambient Card Animations:** Thematic background watermarks placed cleanly behind text and buttons (`z-index: 0/1` vs content `z-index: 2`):
  - Rotating compass (🧭) in Smart Travel Advisor
  - Backpack & floating travel gear (🎒 💸 👟 🧥 🪪) in Packing Checklist
  - Camera silhouette & flash sweep (📸) in Photographer's Guide
  - Radar tower waves & vibrating phone (📡 📞) in SOS & Network Guide
  - Drifting clouds & sun (⛅) behind the Forecast Graph
- **Polished UX:** Top scroll progress bar, `IntersectionObserver` scroll reveal, smooth telemetry number count-up, and a quick back-to-top rocket button.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, Tailwind CSS, Vanilla JavaScript (ES6+) |
| **Data & APIs** | [Open-Meteo Weather & Air Quality API](https://open-meteo.com/) |
| **Audio & Graphics** | HTML5 Canvas API, Web Audio API, HTML5 Audio |
| **Visualization & Icons** | Chart.js, Font Awesome |
| **Animations** | CSS Keyframes, `IntersectionObserver` API |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## 📂 Project Structure

```text
SafeTour-BD/
├── index.html          # Main layout, Tailwind config, Spatial HUD & animation CSS
├── app.js              # Open-Meteo integration, Canvas engine, Audio engine & UI logic
├── sounds/             # (Optional) Local MP3 loops (ocean.mp3, hill.mp3, forest.mp3)
├── screenshots/        # Preview screenshots used in this README
└── README.md           # Project documentation
```

---

## 🚀 Getting Started (Run Locally)

No build tools or package installation required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/safetour-bd.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd safetour-bd
   ```
3. **Launch the app:**
   Open `index.html` directly in any modern browser, or use the **Live Server** extension in VS Code.

---

## 🤝 Contributing & Feedback

Contributions, feature suggestions, and bug reports are welcome! Feel free to open an issue or submit a pull request.

---

<div align="center">
  Made by ## Shawon ## with ❤️ for travelers exploring Bangladesh 🇧🇩
</div>
