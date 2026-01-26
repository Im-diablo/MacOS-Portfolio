# 🍎 MacOS Portfolio

### _Interactive macOS desktop experience in your browser_

A pixel-perfect recreation of macOS interface built with React, TypeScript, and GSAP animations. Experience the familiar macOS environment while exploring my portfolio with interactive dock, windows, and authentic macOS UI elements.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#️-tech-stack--prerequisites)
- [Architecture](#️-architecture-diagram)
- [Project Structure](#-project-structure)
- [User Guide](#-user-guide)
- [Developer Guide](#-developer-guide)
- [Contributing](#-contributing)
- [Known Issues](#️-known-issues)

## ✨ Features

| Feature                  | Description                              | Status   |
| ------------------------ | ---------------------------------------- | -------- |
| **macOS Interface**      | Authentic Big Sur/Monterey design        | Complete |
| **Interactive Dock**     | Animated dock with hover effects         | Complete |
| **Window Management**    | Multi-window system with focus/minimize  | Complete |
| **GSAP Animations**      | Smooth text hover & dock animations      | Complete |
| **Portfolio Showcase**   | Projects, skills, contact, and gallery   | Complete |
| **State Management**     | Zustand for window state management      | Complete |
| **Responsive Design**    | Desktop & tablet optimized               | Complete |
| **Performance**          | Vite-powered fast loading                | Complete |
| **Interactive Elements** | Dynamic font weight animations           | Complete |

## 🛠️ Tech Stack & Prerequisites

### Core Technologies

```mermaid
graph TB
    A[React 19.2.0] --> B[TypeScript 5.9.3]
    B --> C[Vite 7.2.4]
    C --> D[Tailwind CSS 4.1.18]
    D --> E[GSAP Animation]
    E --> F[Georama Font]
    
    G[Node.js 18+] --> H[npm/yarn]
    H --> C
    
    I[ESLint 9.39.1] --> C
```

### Libraries & Dependencies

| Library | Version | Purpose |
|---------|---------|----------|
| @gsap/react | ^2.1.2 | GSAP React integration |
| @tailwindcss/vite | ^4.1.18 | Tailwind Vite plugin |
| gsap | ^3.14.2 | Animation library |
| react | ^19.2.0 | UI framework |
| react-dom | ^19.2.0 | DOM rendering |
| tailwindcss | ^4.1.18 | Utility-first CSS |
| dayjs | ^1.11.19 | Date manipulation |
| immer | ^11.1.3 | Immutable state updates |
| lucide-react | ^0.563.0 | Icon library |
| react-tooltip | ^5.30.0 | Tooltip components |
| zustand | ^5.0.10 | State management |
| typescript | ~5.9.3 | Type safety |
| vite | ^7.2.4 | Build tool |
| eslint | ^9.39.1 | Code linting |

### Requirements

| Tool           | Version | Purpose               |
| -------------- | ------- | --------------------- |
| Node.js        | 18+     | Runtime               |
| npm/yarn       | Latest  | Package Manager       |
| Modern Browser | -       | Chrome/Firefox/Safari |

## 🏗️ Architecture Diagram

```mermaid
flowchart TD
    A[main.tsx] --> B[App.tsx]
    B --> C[Navbar Component]
    B --> D[Welcome Component]
    B --> E[Dock Component]
    
    C --> F[dayjs Time Display]
    C --> G[Navigation Links]
    
    D --> H[useGSAP Hook]
    H --> I[setupTextHover]
    I --> J[Font Weight Animation]
    
    E --> K[Dock Apps]
    E --> L[Window Management]
    L --> M[useWindowStore]
    
    M --> N[Zustand State]
    N --> O[Window Config]
    N --> P[Open/Close/Focus]
    
    Q[Constants] --> R[dockApps]
    Q --> S[locations]
    Q --> T[blogPosts]
    Q --> U[techStack]
    
    V[GSAP Animations] --> W[Dock Hover]
    V --> X[Text Effects]
    
    Y[Tailwind CSS] --> Z[Styling]
```

## 📁 Project Structure

```
MacOS-Portfolio/
├── public/
│   ├── images/              # Wallpapers, app icons & UI assets
│   │   ├── wallpaper*.png   # Desktop backgrounds
│   │   ├── finder.png       # App icons
│   │   ├── safari.png
│   │   ├── terminal.png
│   │   └── ...
│   ├── icons/               # System icons (SVG)
│   │   ├── github.svg
│   │   ├── linkedin.svg
│   │   └── ...
│   └── files/
│       └── resume.pdf       # Resume document
├── src/
│   ├── components/
│   │   ├── Welcome.tsx      # Landing page with GSAP text effects
│   │   ├── Navbar.tsx       # Top navigation bar
│   │   ├── Dock.tsx         # Interactive dock component
│   │   └── index.ts         # Component exports
│   ├── constants/
│   │   └── index.ts         # App configuration & data
│   ├── store/
│   │   └── window.ts        # Zustand window state management
│   ├── index.css           # Global Tailwind styles
│   ├── App.tsx             # Root component
│   └── main.tsx            # Entry point
├── vite.config.ts          # Build configuration with aliases
├── tsconfig*.json          # TypeScript configurations
└── eslint.config.js        # ESLint configuration
```

## 👤 User Guide

### Quick Start

```bash
# 1. Clone repository
git clone <repository-url>
cd MacOS-Portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser
open http://localhost:5173
```

### Available Commands

| Command           | Action               |
| ----------------- | -------------------- |
| `npm run dev`     | Start dev server     |
| `npm run build`   | Build for production |
| `npm run preview` | Preview build        |
| `npm run lint`    | Check code quality   |

## 👨💻 Developer Guide

### Component Architecture

```typescript
// App.tsx - Main layout
const App = () => (
  <main>
    <Navbar />    // Top navigation with time & links
    <Welcome />   // Landing page with GSAP effects
    <Dock />      // Interactive dock with apps
  </main>
);

// Dock.tsx - Interactive dock
const Dock = () => {
  const { openWindow, closeWindow, windows } = useWindowStore();
  
  useGSAP(() => {
    // Dock icon hover animations
    const animateIcons = (mouseX) => {
      // Scale and translate based on mouse distance
    };
  });
};

// Welcome.tsx - GSAP text effects
const Welcome = () => {
  const setupTextHover = (container, type) => {
    // Font weight animation based on mouse proximity
  };
};
```

### Key Features Implementation

- **Window Management**: Zustand store with immer for immutable updates
- **Dock Animations**: GSAP-powered scale and position animations
- **Font Weight Animation**: Dynamic `fontVariationSettings` with GSAP
- **Mouse Interaction**: Distance-based intensity calculation
- **State Management**: Centralized window state with focus/z-index handling
- **Path Aliases**: Vite configuration for clean imports (`#components`, `#store`)

### Configuration Files

```typescript
// constants/index.ts - App data
export const dockApps = [...];     // Dock applications
export const locations = {...};    // File system structure
export const WINDOW_CONFIG = {...}; // Initial window states

// store/window.ts - State management
const useWindowStore = create(immer((set) => ({
  windows: WINDOW_CONFIG,
  openWindow: (windowKey, data) => {...},
  closeWindow: (windowKey) => {...},
  focusWindow: (windowKey) => {...}
})));
```

### Customization Points

```typescript
// Font weights configuration
const FONT_WEIGHTS = {
  subtitle: { min: 100, max: 400, default: 100 },
  title: { min: 400, max: 900, default: 400 },
};

// Dock apps configuration
const dockApps = [
  { id: "finder", name: "Portfolio", icon: "finder.png", canOpen: true },
  { id: "safari", name: "Articles", icon: "safari.png", canOpen: true },
  // ... more apps
];
```

## 🤝 Contributing

### Contribution Workflow

```mermaid
flowchart LR
    A[Fork Repo] --> B[Clone]
    B --> C[Branch]
    C --> D[Code]
    D --> E[Test]
    E --> F[Commit]
    F --> G[Push]
    G --> H[PR]
    H --> I[Review]
    I --> J[Merge]
```

### Guidelines

- Follow TypeScript best practices
- Maintain responsive design
- Test animations on different devices
- Keep components modular
- Document complex logic
- Use path aliases for imports
- Follow Zustand patterns for state management

## ⚠️ Known Issues

| Issue                 | Status        | Workaround                  |
| --------------------- | ------------- | --------------------------- |
| Mobile responsiveness | In Progress   | Desktop/tablet only message |
| Font loading delay    | Investigating | Preload Georama font        |
| GSAP cleanup          | Fixed         | Proper useEffect cleanup    |
| Window positioning    | Minor         | Fixed positions in CSS      |
| Gallery images        | Missing       | Placeholder images needed   |

---

<div align="center">
  <h3>Made With 💗 by BlaZe</h3>
  <p><em>Bringing macOS magic to the web</em></p>
  
  [![GitHub stars](https://img.shields.io/github/stars/username/macos-portfolio?style=social)](https://github.com/username/macos-portfolio)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
</div>