# 🎯 Marble Machine

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?style=for-the-badge&logo=three.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Web Audio](https://img.shields.io/badge/Web_Audio-Synthesized-FF6B6B?style=for-the-badge)
![4 Modes](https://img.shields.io/badge/Modes-4-22C55E?style=for-the-badge)
![4 Cameras](https://img.shields.io/badge/Cameras-4-8B5CF6?style=for-the-badge)
![Zero Assets](https://img.shields.io/badge/Zero-External_Assets-4CAF50?style=for-the-badge)

**A 3D marble machine.**

*Free · Race · Challenge · Sandbox*

[🚀 Run](#-run) • [✨ Included](#-included) • [🏗️ Architecture](#️-architecture) • [🗺️ Not Yet Built](#-not-yet-built)

</div>

---

## 📖 Overview

**Marble Machine** is a **3D marble machine** built with **Three.js** — a **physics playground** where marbles roll down ramps, spin through a spinner, drop through a glass funnel, and finish.

### Core Idea

> **Build the machine. Release the marbles. Watch gravity do the rest.**
>
> **Four modes. Four cameras. Synthesized sounds. No external assets.**

### The Marble Flow

```mermaid
flowchart LR
    Release["🎯 Release<br/>marbles from the top"] --> Ramps["🛤️ Ramps<br/>roll down"]
    Ramps --> Spinner["🌀 Spinner<br/>rotate through"]
    Spinner --> Funnel["⚗️ Glass funnel<br/>funnel down"]
    Funnel --> Finish["🏁 Finish<br/>line reached"]
    Finish --> Mode{"Which mode?"}
    Mode -->|Free| Free["🌊 Free play"]
    Mode -->|Race| Race["🏆 First finisher wins"]
    Mode -->|Challenge| Challenge["⏱️ 10 marbles in 60 s"]
    Mode -->|Sandbox| Sandbox["🧪 Build and play"]

    style Release fill:#61DAFB,color:#000
    style Ramps fill:#22C55E,color:#fff
    style Spinner fill:#8B5CF6,color:#fff
    style Funnel fill:#0EA5E9,color:#fff
    style Finish fill:#FFD700,color:#000
    style Mode fill:#FFB454,color:#000
    style Free fill:#4CAF50,color:#fff
    style Race fill:#FF6B6B,color:#fff
    style Challenge fill:#FF3F9E,color:#fff
    style Sandbox fill:#0f3460,color:#fff
```

---

## 🚀 Run

**Needs Node 18+.**

```bash
npm install
npm run dev        # open the printed address
npm run build      # makes a deployable dist/
```

---

## ✨ Included

<div align="center">

| 🎮 Four Modes | 🏗️ Machine Parts |
|:---:|:---:|
| **Free** — no goal, just play | **Ramps** |
| **🏁 Race** — first finisher wins | **Spinner** |
| **🎯 Challenge** — finish 10 marbles within 60 seconds after release | **Glass funnel** |
| **🧪 Sandbox** — build and play | **Finish** |

</div>

### 🎮 Four Modes

<div align="center">

| Mode | Rules |
|:----:|-------|
| **🌊 Free** | **No goal, no timer** — **watch marbles roll** |
| **🏆 Race** | **The first finisher wins** |
| **🎯 Challenge** | **Finish 10 marbles within 60 seconds after release** |
| **🧪 Sandbox** | **Build and play freely** |

</div>

### 🎥 Four Cameras

<div align="center">

| Camera | Purpose |
|:------:|---------|
| **🔍 Overview** | **See the whole machine** |
| **👁️ Follow** | **Track a marble** |
| **👤 First-person** | **Ride a marble** |
| **🎬 Cinematic** | **The best angles** |

</div>

### 🔊 Synthesized Sounds

> **Impact and finish sounds** — **synthesized in the browser** — **no audio files.**

---

## 🏗️ Architecture

### System Overview

```mermaid
flowchart TB
    subgraph ENTRY["🚀 Entry"]
        Vite["Vite<br/>dev · build"]
    end

    subgraph RENDER["🎨 Rendering"]
        ThreeJS["Three.js<br/>3D scene"]
        Cameras["4 cameras<br/>overview · follow<br/>first-person · cinematic"]
    end

    subgraph MACHINE["🏗️ Machine"]
        Ramps["Ramps"]
        Spinner["Spinner"]
        Funnel["Glass funnel"]
        Finish["Finish"]
    end

    subgraph PHYSICS["⚙️ Physics"]
        Marbles["Marbles<br/>rolling · collisions"]
    end

    subgraph MODES["🎮 Modes"]
        Free["Free"]
        Race["Race"]
        Challenge["Challenge"]
        Sandbox["Sandbox"]
    end

    subgraph AUDIO["🔊 Audio"]
        Synth["Synthesized<br/>impact · finish"]
    end

    ENTRY --> RENDER
    RENDER --> MACHINE
    MACHINE --> PHYSICS
    PHYSICS --> MODES
    MODES --> AUDIO

    style ENTRY fill:#646CFF,color:#fff
    style RENDER fill:#000,color:#fff
    style MACHINE fill:#22C55E,color:#fff
    style PHYSICS fill:#8B5CF6,color:#fff
    style MODES fill:#FFB454,color:#000
    style AUDIO fill:#FF6B6B,color:#fff
```

### Design Principles

<div align="center">

| Principle | Implementation |
|:---------:|---------------|
| **🎨 Three.js rendering** | **The 3D scene is built with Three.js** |
| **🎥 Four camera modes** | **Overview · follow · first-person · cinematic** — **the machine from every angle** |
| **🎮 Four distinct modes** | **Free · race · challenge · sandbox** — **different ways to play the same machine** |
| **🔊 Synthesized audio** | **Impact and finish sounds generated in the browser** — **no audio files** |
| **🚫 Zero external assets** | **Everything is generated in code** |
| **🚫 Honest scope** | **Not yet built** items are clearly listed — **not faked** |

</div>

---

## ⚠️ Not Yet Built

> **These are stated honestly — not faked.**

<div align="center">

| Feature | Status |
|:-------:|:------:|
| **🔄 Loops** | ❌ |
| **🌀 Spirals** | ❌ |
| **⬆️ Lifts** | ❌ |
| **⚖️ Seesaws** | ❌ |
| **🚀 Launchers** | ❌ |
| **🔀 Sorters** | ❌ |
| **🔘 Switches** | ❌ |
| **💧 Water wheel** | ❌ |
| **🔊 Rolling and gear sounds** | ❌ |
| **🏠 Main menu** | ❌ |
| **⚙️ Quality settings** | ❌ |
| **📦 Instancing** | ❌ |
| **🖱️ Drag and drop** | ❌ |
| **📷 Depth of field** | ❌ |
| **✨ Particles** | ❌ |
| **🌑 Ambient occlusion** | ❌ |

</div>

---

## 🗺️ Roadmap

### ✅ Current

- [x] Node 18+ with `npm install`, `npm run dev`, and `npm run build`
- [x] Deployable `dist/` output
- [x] Three.js 3D rendering
- [x] **Ramps**
- [x] **Spinner**
- [x] **Glass funnel**
- [x] **Finish**
- [x] **Free mode**
- [x] **Race mode** — first finisher wins
- [x] **Challenge mode** — finish 10 marbles within 60 seconds after release
- [x] **Sandbox mode**
- [x] **Overview camera**
- [x] **Follow camera**
- [x] **First-person camera**
- [x] **Cinematic camera**
- [x] **Synthesized impact and finish sounds**
- [x] **Zero external assets**

### 🔜 Not Yet Built

- [ ] **Loops**
- [ ] **Spirals**
- [ ] **Lifts**
- [ ] **Seesaws**
- [ ] **Launchers**
- [ ] **Sorters**
- [ ] **Switches**
- [ ] **Water wheel**
- [ ] **Rolling and gear sounds**
- [ ] **Main menu**
- [ ] **Quality settings**
- [ ] **Instancing**
- [ ] **Drag and drop**
- [ ] **Depth of field**
- [ ] **Particles**
- [ ] **Ambient occlusion**

---

## 🤝 Contributing

Contributions are welcome. Please:

1. Fork the repository
2. **Keep it Three.js-based** — that's the rendering foundation
3. **Keep the camera system** — overview, follow, first-person, and cinematic
4. **Keep audio synthesized** — no audio files
5. **Keep the four modes** — free, race, challenge, sandbox
6. **Never ship a third-party asset**
7. **Update the "Not Yet Built" list** when you complete a feature
8. **Keep `npm run build` producing a deployable `dist/`**
9. **Test on Chrome, Edge, and Firefox** before submitting
10. Submit a Pull Request

### Guidelines

- **Never claim a feature is built** when the roadmap says otherwise
- **Never break the build step** — `npm run build` must always produce a deployable `dist/`
- **Never add a required backend**
- **Never ship an asset file**
- **Never present a stub as a feature**

---

## 📜 License

MIT — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Three.js** — for making 3D physics playgrounds this approachable
- **Every marble machine that ever made you watch gravity do its thing** — this one's for you

---

<div align="center">

### 🎯 RELEASE. ROLL. SPIN. FINISH.

**A 3D marble machine.**

**Four modes. Four cameras. Synthesized sounds. Zero external assets.**

<br>

> 🎥 **Overview · follow · first-person · cinematic** — **the machine from every angle.**

<br>

⭐ If Marble Machine made you watch marbles for longer than expected, consider giving it a star.

<br>

[⬆ Back to Top](#-marble-machine)

</div>
