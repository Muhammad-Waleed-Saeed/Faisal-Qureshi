# Faisal Qureshi — Editorial Website & Interactive Mindmap

[![Live Demo](https://img.shields.io/badge/Live_Demo-Firebase_Hosting-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://faisal--qureshi.web.app/)
[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Maintained by MW Creations](https://img.shields.io/badge/Developed_by-MW_Creations-10B981?style=for-the-badge)](https://github.com/Muhammad-Waleed-Saeed)

An editorial web platform and interactive mindmap interface built for **Faisal Qureshi**, designed to showcase ideas, visual storytelling, and structured knowledge mapping through a responsive, high-performance user interface.

**Live Application:** [https://faisal--qureshi.web.app/](https://faisal--qureshi.web.app/)

---

## Features

- **Editorial Reading Experience:** Clean typography, structured content hierarchy, and distraction-free article/profile layouts.
- **Interactive Mindmap Interface:** Dynamic visual node exploration allowing visitors to navigate connected concepts, ideas, and topics intuitively.
- **Responsive Design:** Fully adapted across desktop, tablet, and mobile viewports.
- **Fast Client-Side Navigation:** Single-page application (SPA) architecture powered by React and Vite for instant transitions.
- **Firebase Hosting:** Deployed on Google Firebase with global CDN caching and SSL.

---

## Tech Stack

- **Frontend Framework:** React (Vite)
- **Styling & UI:** Tailwind CSS, Ant Design (`antd`), Font Awesome
- **Deployment & Hosting:** Firebase Hosting (`faisal--qureshi.web.app`)

---

## Project Structure

```text
Faisal-Qureshi/
├── public/                 # Static assets, favicons, and metadata
├── src/
│   ├── assets/             # Images, icons, and media files
│   ├── components/         # Reusable UI components (Navbar, Footer, Mindmap nodes, Cards)
│   ├── data/               # Structured content and mindmap node datasets
│   ├── pages/              # Main route views (Home, Editorial, Mindmap, Contact)
│   ├── styles/             # Global styles and Tailwind theme configuration
│   ├── App.jsx             # Root application component and routing
│   └── main.jsx            # Application entry point
├── .firebaserc             # Firebase project configuration
├── firebase.json           # Firebase hosting and rewrite rules
├── index.html              # HTML entry template
├── package.json            # Dependencies and build scripts
└── vite.config.js          # Vite bundler configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**
- **Firebase CLI** (optional, for deployment)

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Muhammad-Waleed-Saeed/Faisal-Qureshi.git](https://github.com/Muhammad-Waleed-Saeed/Faisal-Qureshi.git)
   cd Faisal-Qureshi
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

---

## Build & Deployment

### Production Build

Generate an optimized production bundle in the `dist/` directory:

```bash
npm run build
```

### Deploy to Firebase Hosting

1. Log in to Firebase:
   ```bash
   firebase login
   ```

2. Deploy the build output:
   ```bash
   firebase deploy --only hosting
   ```

---

## Developer & Agency

Designed and developed by **Muhammad Waleed** at **MW Creations**.

- **GitHub:** [@Muhammad-Waleed-Saeed](https://github.com/Muhammad-Waleed-Saeed)
- **Agency Contact:** mwcreations.dev@gmail.com

---

## License

This project is proprietary and created exclusively for **Faisal Qureshi**. All rights reserved.
