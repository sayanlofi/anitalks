<div align="center">

<!-- Header Wave -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:8B5CF6,50:6366F1,100:06B6D4&height=180&section=header&text=AniTalks&fontSize=55&fontColor=ffffff&fontAlignY=38&desc=Where%20Anime%20Meets%20Community&descAlignY=62&descSize=18" width="100%" />

<br/>

<a href="https://anitalks.vercel.app/">
  <img src="AniTalks/public/logo-mark.png" alt="AniTalks Logo" width="110" />
</a>

### **Your fandom. Your identity. Your community.**

*A next-gen community platform for anime lovers, manga readers, and gaming enthusiasts — blending the real-time social vibe of **Discord** with the deep discussion threads of **Reddit**.*

<br/>

<!-- Primary Action Badges -->
[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-anitalks.vercel.app-8B5CF6?style=for-the-badge)](https://anitalks.vercel.app/)
[![Security Policy](https://img.shields.io/badge/🛡️_Security-Policy_Active-22C55E?style=for-the-badge)](SECURITY.md)
[![License: MIT](https://img.shields.io/badge/📄_License-MIT-3B82F6?style=for-the-badge)](LICENSE)

<!-- Dynamic GitHub Repo Badges -->
![GitHub Stars](https://img.shields.io/github/stars/sayanshin/anitalks?style=flat-square&color=F59E0B)
![GitHub Forks](https://img.shields.io/github/forks/sayanshin/anitalks?style=flat-square&color=8B5CF6)
![GitHub Issues](https://img.shields.io/github/issues/sayanshin/anitalks?style=flat-square&color=EC4899)
![Last Commit](https://img.shields.io/github/last-commit/sayanshin/anitalks?style=flat-square&color=06B6D4)

<!-- Quick Navigation -->
[🌐 Live App](https://anitalks.vercel.app/) • [✨ Features](#-features) • [📸 Preview](#-screenshots) • [⚙️ Setup](#️-getting-started) • [🐛 Report Bug](https://github.com/sayanshin/anitalks/issues/new?labels=bug) • [💡 Request Feature](https://github.com/sayanshin/anitalks/issues/new?labels=enhancement)

</div>

---

## 🌌 About AniTalks

**AniTalks** is built for fans who want more than a generic comment section. Whether you're breaking down the latest episode plot twists, settling *Gojo vs. Sukuna* debates, ranking seasonal anime tier lists, or flexing your gaming setup, AniTalks gives your fandom a home.

> *"This isn't just another discussion forum — it's an identity-driven hub built around anime, manga, and gaming culture."*

---

## ✨ Features

| Category | What You Can Do |
| :--- | :--- |
| 👤 **Custom Profiles** | Personalize avatars, banners, bios, status indicators, badges, and favorite anime/game showcases. |
| 💬 **Community Board** | Create rich posts with image uploads, nested replies, spoiler tags, reactions, and category filters. |
| ⚔️ **Character Matchups** | Launch head-to-head anime & gaming battles and let the community vote on the winner. |
| 🗳️ **Polls & Tier Lists** | Run live community polls and build shareable rankings for anime, characters, and games. |
| 🔔 **Smart Activity** | Get notified on replies, reactions, and mentions, plus bookmark threads for later. |
| 🛡️ **Safety & Moderation** | Powered by Firebase Auth, Firestore security rules, user blocking, reporting, and admin controls. |

---

## 📸 Screenshots

<div align="center">

| 🏠 Home Feed | 💬 Community Board |
| :---: | :---: |
| <img src="AniTalks/public/Home.png" alt="AniTalks Home" width="420"/> | *Upload `community.png` to `AniTalks/public/` and update path* |

| 👤 User Profile | ⚔️ Character Matchups |
| :---: | :---: |
| *Upload `profile.png` to `AniTalks/public/` and update path* | *Upload `matchup.png` to `AniTalks/public/` and update path* |

</div>

---

## 🛠️ Tech Stack

<div align="center">

| Layer | Technologies |
| :--- | :--- |
| **Frontend & UI** | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white) |
| **Backend & Cloud** | ![Firebase Auth](https://img.shields.io/badge/Firebase_Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black) ![Cloud Firestore](https://img.shields.io/badge/Cloud_Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black) ![Firebase Storage](https://img.shields.io/badge/Firebase_Storage-FFCA28?style=flat-square&logo=firebase&logoColor=black) |
| **Hosting & Tooling** | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white) |

</div>

---

## ⚙️ Getting Started

<details>
<summary><b>📦 Click to expand local installation instructions</b></summary>

<br/>

### 1. Prerequisites
- **Node.js** `18.17+`
- **npm** or **yarn**
- A **Firebase Project** with *Authentication*, *Firestore*, and *Storage* enabled

### 2. Clone & Install

```bash
# Clone the repository
git clone [https://github.com/sayanshin/anitalks.git](https://github.com/sayanshin/anitalks.git)

# Navigate into the app directory
cd anitalks/AniTalks

# Install dependencies
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file inside `AniTalks/` and add your Firebase keys:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Run Locally

```bash
npm run dev
```

Visit **`http://localhost:3000`** in your browser.

</details>

---

## 📂 Project Structure

```text
anitalks/
├── AniTalks/                 # Main Next.js application
│   ├── public/               # Static assets, logo-mark.png, Home.png
│   ├── src/                  # Pages, components, hooks, Firebase config
│   ├── firestore.rules       # Database security rules
│   └── package.json          # Project dependencies & scripts
├── LICENSE                   # MIT License
├── README.md                 # Project documentation
└── SECURITY.md               # Vulnerability reporting policy
```

---

## 🗺️ Roadmap

- [x] Core UI & dark anime-inspired theme
- [x] Firebase Authentication & Firestore security rules
- [x] Live deployment on Vercel (`anitalks.vercel.app`)
- [ ] Custom user profiles, badges & favorite showcases
- [ ] Community board with rich media & nested replies
- [ ] Interactive character matchups & live polls
- [ ] Shareable anime/game tier list builder
- [ ] Real-time notifications & admin moderation panel

---

## 🤝 Contributing

Contributions, bug reports, and feature ideas are always welcome!

1. **Fork** the repository
2. **Create** your feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m "feat: add amazing feature"`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## 📄 License & Security

- Licensed under the [**MIT License**](LICENSE).
- Found a security issue? Check our [**Security Policy**](SECURITY.md) to report it responsibly.

---

<div align="center">

### 💜 Built by [Sayan Chatterjee](https://x.com/sayanshin)

*One community. Countless fandoms. Infinite conversations.*

**If you enjoy AniTalks, drop a ⭐ on the repository!**

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:8B5CF6,50:6366F1,100:06B6D4&height=100&section=footer" width="100%" />

</div>
