<div align="center">

# 🛡️ Mariya Bhuriyaseth — Cybersecurity & VAPT Portfolio

**Securing Digital Frontiers. One Vulnerability at a Time.**

[![React](https://img.shields.io/badge/React-19.0-07111F?style=for-the-badge&logo=react&logoColor=00E5A8)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.2-07111F?style=for-the-badge&logo=vite&logoColor=00E5A8)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-07111F?style=for-the-badge&logo=tailwindcss&logoColor=00E5A8)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.4-07111F?style=for-the-badge&logo=framer&logoColor=00E5A8)](https://www.framer.com/motion/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-07111F?style=for-the-badge&logo=greensock&logoColor=00E5A8)](https://gsap.com/)

A modern, interactive cybersecurity portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **GSAP**—showcasing Vulnerability Assessment & Penetration Testing (VAPT) skills, security projects, verified certifications, and a built-in interactive terminal.

[GitHub](https://github.com/Mariya-bhuriyaseth) • [LinkedIn](https://www.linkedin.com/in/gjcomp2024-mar022/) • [Email](mailto:bhuriyasethmariya@gmail.com)

</div>

---

## ✨ Key Features

- **Interactive Security Terminal** (`InteractiveTerminal.jsx`) — A working in-browser CLI supporting `help`, `about`, `skills`, `projects`, `experience`, `education`, `contact`, and `clear`, complete with typing animations, quick-command chips, and command history navigation.
- **Cyber-Navy Design System** — Built around a deep navy palette (`#07111F`, `#0B1726`, `#101F30`) with cyber-emerald (`#00E5A8`) and teal (`#00D9C0`) accents, paired with `Space Grotesk`, `Inter`, and `JetBrains Mono` typography.
- **Motion & Accessibility** — Smooth scroll reveals and micro-interactions powered by `framer-motion` and `gsap`, with `useReducedMotion` support, a custom `CyberBackground`, and `CustomCursor`.
- **In-App Resume & Credential Viewer** — Preview and download the bundled resume PDF (`ResumeModal.jsx`) and inspect verified certificates (PDF & image previews) directly in the portfolio.
- **Centralized Data Layer** — All profile details, skills, projects, experience, certifications, and education are driven from [`src/data/portfolioData.js`](src/data/portfolioData.js) for effortless updates.

---

## 🚀 Featured Projects & Labs

| Project | Category | Highlights |
| :--- | :--- | :--- |
| **[DeepShield](https://green-sound-101b.bhuriyasethmariya.workers.dev/)** | Cybersecurity / Security Analysis | GTU SBTP 2026 Capstone. Browser-based scam & phishing detection tool using Python/Flask & MERN stack, VirusTotal API, AbuseIPDB API, JWT auth, and Chart.js analytics. |
| **[HostAura](public/hostaura-demo.mp4)** | Flutter / Full-Stack | Three-portal Hostel Management System (Student App, Warden App, Admin Web Dashboard) built with Flutter, Dart, Supabase, and PostgreSQL. ([Demo Video](public/hostaura-demo.mp4)) |
| **OWASP Juice Shop Security Testing** | Web Application Security | Hands-on VAPT practice covering endpoint enumeration, HTTP interception via Burp Suite, and OWASP Top 10 vulnerabilities (Injection, Broken Access Control, XSS). |
| **TryHackMe – Expressway** | Hands-on Cybersecurity Learning | Guided practical labs in Linux CLI, Nmap service enumeration, networking fundamentals, and threat analysis. |

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS 3.4
- **Animations & Icons:** Framer Motion 12, GSAP 3.12, Lucide React
- **Build & Tooling:** PostCSS, Autoprefixer, Rollup (`manualChunks` for `react`, `motion`, and `icons`)

---

## 📂 Project Structure

```text
portfolio/
├── public/
│   ├── Mariya_Bhuriyaseth_Resume.pdf
│   ├── hostaura-demo.mp4
│   └── profile.jpg
├── src/
│   ├── assets/
│   │   ├── Mariya_Bhuriyaseth_Resume.pdf
│   │   └── certificates/               # Verified training & hackathon certificates
│   ├── components/
│   │   ├── AboutSection.jsx
│   │   ├── CertificationsSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── CyberBackground.jsx
│   │   ├── EducationSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── InteractiveTerminal.jsx
│   │   ├── LinkNoticeModal.jsx
│   │   ├── MotionPrimitives.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ResumeModal.jsx
│   │   └── SkillsSection.jsx
│   ├── data/
│   │   └── portfolioData.js            # Single source of truth for all content
│   ├── utils/
│   │   └── downloadResume.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## ⚙️ Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm**

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mariya-bhuriyaseth/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview the production build**
   ```bash
   npm run preview
   ```

---

## 🔧 Configuration & Customization

- **Portfolio Content:** Update [`src/data/portfolioData.js`](src/data/portfolioData.js) to edit profile info, skills, projects, experience, certifications, or education without touching UI components.
- **Contact Form Endpoint (Optional):** Set `VITE_CONTACT_ENDPOINT` in a `.env` file (e.g., a Formspree endpoint) to enable direct form submissions:
  ```env
  VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
  ```
- **Profile Photo & Resume:** Replace `public/profile.jpg` and `src/assets/Mariya_Bhuriyaseth_Resume.pdf` (mirrored in `public/Mariya_Bhuriyaseth_Resume.pdf`).

---

## 🌐 Deployment

`vite.config.js` is configured with `base: './'`, making the production `dist/` bundle ready to deploy out of the box on **GitHub Pages**, **Vercel**, **Netlify**, or **Cloudflare Pages**.

---

## 📬 Connect

- **GitHub:** [@Mariya-bhuriyaseth](https://github.com/Mariya-bhuriyaseth)
- **LinkedIn:** [Mariya Bhuriyaseth](https://www.linkedin.com/in/gjcomp2024-mar022/)
- **Email:** [bhuriyasethmariya@gmail.com](mailto:bhuriyasethmariya@gmail.com)

---

<div align="center">
  <sub>Built with React, Vite & Tailwind CSS • Focused on Cybersecurity, VAPT & Defensive Engineering</sub>
</div>
