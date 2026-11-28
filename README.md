<div align="center">

<!-- Replace with your logo: place it at public/assets/logo.png -->
<!-- <img src="public/assets/logo.png" alt="AniTalks Logo" width="120" /> -->

# 🌌 AniTalks

### Where Anime Meets Community

**Your fandom. Your identity. Your community.**

A community platform for anime lovers, manga readers and gaming enthusiasts, with the social feel of Discord and the discussion depth of Reddit.

<br/>

[![Live Demo](https://img.shields.io/badge/Live%20Demo-anitalks.vercel.app-8B5CF6?style=for-the-badge&logo=vercel&logoColor=white)](https://anitalks.vercel.app/)
[![Status](https://img.shields.io/badge/Status-In%20Development-F59E0B?style=for-the-badge)](#-roadmap)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-22C55E?style=for-the-badge)](#-contributing)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

[**Live Demo**](https://anitalks.vercel.app/) · [**Report a Bug**](../../issues/new?labels=bug) · [**Request a Feature**](../../issues/new?labels=enhancement)

</div>

---

## 📑 Table of Contents

- [About](#-about)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Vision](#-vision)
- [License](#-license)

---

## ✨ About

**AniTalks** is an anime and gaming community platform where fans can build their own identity, meet like-minded people, and take part in the conversations they care about: sharing theories, debating character matchups, running polls, and ranking their favourites.

Whether you're a veteran otaku, a casual viewer, a manga reader or a hardcore gamer, there's a place for you here.

> **This isn't just another discussion forum. It's a community built around fandom.**

### Highlights

| | Feature | Description |
|---|---|---|
| 👤 | **Custom Profiles** | Avatars, banners, bios and badges |
| 💬 | **Community Board** | Discuss anime, manga, gaming and everything in between |
| 🔥 | **Reactions** | React to posts and comments |
| 🗳️ | **Polls** | Let the community decide |
| ⚔️ | **Character Matchups** | Settle debates like *Gojo vs Sukuna* |
| 🏆 | **Tier Lists** | Rank your favourite anime, characters and games |
| 🔖 | **Bookmarks** | Save discussions for later |
| 🔔 | **Notifications** | Stay up to date with community activity |
| 👥 | **Member Directory** | Discover people with shared interests |
| 🛡️ | **Moderation** | Reporting, blocking and role-based controls |

---

## 📸 Screenshots

> Add screenshots of your app here. Save images in `public/assets/screenshots/` and update the paths below.

<div align="center">

| Home | Community Board |
|:---:|:---:|
| ![Home](public/assets/screenshots/home.png) | ![Community](public/assets/screenshots/community.png) |

| Profile | Character Matchup |
|:---:|:---:|
| ![Profile](public/assets/screenshots/profile.png) | ![Matchup](public/assets/screenshots/matchup.png) |

</div>

---

## 🎨 Design Philosophy

AniTalks is designed to feel premium and immersive:

- 🌙 Dark, anime-inspired interface
- 💜 Purple, violet and electric-blue accents
- ✨ Smooth animations and transitions
- 📱 Responsive, mobile-friendly layouts
- 🎮 Discord-inspired user profiles
- 🧭 Clean discussion cards and intuitive navigation

---

## 🚀 Features

<details open>
<summary><b>👤 Personalized User Profiles</b></summary>

<br/>

- Unique usernames and profile URLs
- Custom avatars and banners
- Display names and bios
- Favourite anime, games and characters
- Online / offline status
- Custom badges and achievements
- Profile statistics

</details>

<details open>
<summary><b>💬 Community Discussions</b></summary>

<br/>

- Create and share posts across multiple categories
- Image attachments
- Comments and nested replies
- Reactions and bookmarks
- Search and sorting
- Spoiler protection

</details>

<details open>
<summary><b>⚔️ Anime & Gaming Activities</b></summary>

<br/>

- Character battles and matchups
- Community polls
- Anime and gaming recommendations
- Tier lists
- Fan theories and discussions

</details>

<details open>
<summary><b>🔔 Community Interaction</b></summary>

<br/>

- Real-time-style notifications
- Member discovery
- User blocking
- Content reporting
- Moderator and administrator controls

</details>

<details open>
<summary><b>🛡️ Security & Moderation</b></summary>

<br/>

- Firebase Authentication
- Protected routes
- Role-based permissions
- Firestore security rules
- Content moderation tools
- Spam prevention

</details>

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Framework** | [Next.js](https://nextjs.org/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Authentication** | [Firebase Authentication](https://firebase.google.com/products/auth) |
| **Database** | [Cloud Firestore](https://firebase.google.com/products/firestore) |
| **File Storage** | [Firebase Storage](https://firebase.google.com/products/storage) |
| **Deployment** | [Vercel](https://vercel.com/) |
| **Version Control** | [GitHub](https://github.com/) |

---

## ⚙️ Getting Started

Follow these steps to run AniTalks on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) **18.17 or later**
- **npm** (comes with Node.js)
- A [Firebase](https://console.firebase.google.com/) project with **Authentication**, **Firestore** and **Storage** enabled

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/AniTalks.git
```

**2. Navigate into the project**

```bash
cd AniTalks
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Copy the example file and fill in your Firebase credentials:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

> 💡 You can find these values in the Firebase Console under **Project Settings → General → Your apps**.

**5. Start the development server**

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser. 🎉

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the codebase |

---

## 📂 Project Structure

```text
AniTalks/
│
├── public/
│   └── assets/              # Static assets (images, logos, screenshots)
│
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── community/       # Discussion board
│   │   ├── profile/         # User profiles
│   │   ├── members/         # Member directory
│   │   ├── notifications/   # Notification centre
│   │   ├── bookmarks/       # Saved discussions
│   │   ├── settings/        # Account settings
│   │   ├── login/           # Sign in
│   │   ├── register/        # Sign up
│   │   └── admin/           # Admin & moderator dashboard
│   │
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Firebase config & shared libraries
│   ├── hooks/               # Custom React hooks
│   ├── types/               # TypeScript type definitions
│   └── utils/               # Helper functions
│
├── .env.example             # Environment variable template
├── package.json
└── README.md
```

> *This reflects the intended architecture; folders may evolve as development continues.*

---

## 🗺️ Roadmap

AniTalks is being built in stages. Here's where things stand:

- [ ] Project setup and design system
- [ ] Responsive homepage and navigation
- [ ] Firebase integration
- [ ] User authentication
- [ ] Customizable user profiles
- [ ] Community discussion board
- [ ] Posts, comments and reactions
- [ ] Bookmarks and search
- [ ] Polls and character matchups
- [ ] Tier lists and recommendations
- [ ] Member directory
- [ ] Notifications
- [ ] Admin and moderator dashboard
- [ ] Security and moderation
- [ ] Testing and optimization
- [ ] Production deployment

Have an idea that isn't listed? [Open a feature request](../../issues/new?labels=enhancement)!

---

## 🤝 Contributing

AniTalks is a community-focused project, and contributions of all kinds are welcome, whether it's code, design, bug reports or ideas.

1. **Fork** the repository
2. **Create** a feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit** your changes
   ```bash
   git commit -m "feat: add amazing feature"
   ```
4. **Push** to your branch
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

Please keep your changes focused and describe what they do in the PR. Let's make AniTalks better together! 💜

---

## 💜 Vision

Anime and gaming are more than entertainment. They're communities, conversations, friendships and shared experiences.

AniTalks aims to bring those experiences together in one place: where your favourite character can start a debate, your theory can spark a discussion, and your profile represents who you are.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

<!-- If you choose a different license, update the line above and add a LICENSE file. -->

---

<div align="center">

### 🌌 Welcome to AniTalks.

**One community. Countless fandoms. Infinite conversations.**

*Where every fan has a voice.*

<br/>

Made with 💜 for the anime and gaming community.

<br/>

⭐ **If you like this project, consider giving it a star!** ⭐

</div>
