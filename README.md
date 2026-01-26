# 🍎 MacOS Portfolio

## _Interactive macOS desktop experience in your browser_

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
| **Window Management**    | Multi-window system with focus/minimize/maximize | Complete |
| **GSAP Animations**      | Smooth text hover & dock animations      | Complete |
| **Portfolio Showcase**   | Projects, skills, contact, and gallery   | Complete |
| **State Management**     | Zustand for window state management      | Complete |
| **Responsive Design**    | Desktop & tablet optimized               | Complete |
| **Performance**          | Vite-powered fast loading                | Complete |
| **Interactive Elements** | Dynamic font weight animations           | Complete |
| **Window Wrapper HOC**   | Reusable window component wrapper        | Complete |
| **Draggable Windows**    | GSAP Draggable plugin integration        | Complete |
| **Terminal Interface**   | Tech stack display in terminal style     | Complete |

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
    B --> F[Terminal Window]
    
    C --> G[dayjs Time Display]
    C --> H[Navigation Links]
    
    D --> I[useGSAP Hook]
    I --> J[setupTextHover]
    J --> K[Font Weight Animation]
    
    E --> L[Dock Apps]
    E --> M[Window Management]
    M --> N[useWindowStore]
    
    N --> O[Zustand State]
    O --> P[Window Config]
    O --> Q[Open/Close/Focus/Maximize]
    
    R[WindowWrapper HOC] --> S[Draggable Windows]
    R --> T[Window Animations]
    
    U[Constants] --> V[dockApps]
    U --> W[locations]
    U --> X[blogPosts]
    U --> Y[techStack]
    U --> Z[socials]
    
    AA[GSAP Animations] --> BB[Dock Hover]
    AA --> CC[Text Effects]
    AA --> DD[Window Transitions]
    
    EE[Tailwind CSS] --> FF[Styling]
```

## 📁 Project Structure

```text
MacOS-Portfolio/
├── public/
│   ├── images/              # Wallpapers, app icons & UI assets
│   │   ├── wallpaper*.png   # Desktop backgrounds (4 variants)
│   │   ├── finder.png       # App icons
│   │   ├── safari.png
│   │   ├── terminal.png
│   │   ├── contact.png
│   │   ├── photos.png
│   │   ├── trash.png
│   │   ├── blog*.png        # Blog post images
│   │   └── logo.svg         # Brand logo
│   ├── icons/               # System icons (SVG)
│   │   ├── github.svg
│   │   ├── linkedin.svg
│   │   ├── twitter.svg
│   │   ├── wifi.svg
│   │   ├── search.svg
│   │   ├── user.svg
│   │   └── mode.svg
│   ├── files/
│   │   └── resume.pdf       # Resume document
│   ├── macbook.png          # Device mockup
│   └── vite.svg             # Vite logo
├── src/
│   ├── components/
│   │   ├── Welcome.tsx      # Landing page with GSAP text effects
│   │   ├── Navbar.tsx       # Top navigation bar
│   │   ├── Dock.tsx         # Interactive dock component
│   │   ├── WindowControls.tsx # Window control buttons
│   │   └── index.ts         # Component exports
│   ├── constants/
│   │   └── index.ts         # App configuration & data
│   ├── store/
│   │   └── window.ts        # Zustand window state management
│   ├── hoc/
│   │   └── WindowWrapper.tsx # Higher-order component for windows
│   ├── windows/
│   │   ├── Terminal.tsx     # Terminal window component
│   │   └── index.ts         # Window exports
│   ├── assets/              # Static assets
│   ├── index.css           # Global Tailwind styles
│   ├── App.tsx             # Root component
│   └── main.tsx            # Entry point
├── CHANGELOG.md            # Project changelog
├── CONTRIBUTING.md         # Contribution guidelines
├── LICENSE                 # MIT license
├── vite.config.ts          # Build configuration with aliases
├── tsconfig*.json          # TypeScript configurations
├── jsconfig.json           # JavaScript configuration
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
const App = () => {
  gsap.registerPlugin(Draggable);
  return (
    <main>
      <Navbar />     // Top navigation with time & links
      <Welcome />    // Landing page with GSAP effects
      <Dock />       // Interactive dock with apps
      <Terminal />   // Terminal window component
    </main>
  );
};

// Dock.tsx - Interactive dock
const Dock = () => {
  const { openWindow, closeWindow, windows } = useWindowStore();
  
  useGSAP(() => {
    const animateIcons = (mouseX: number) => {
      // Scale and translate based on mouse distance
      const intensity = Math.exp(-(distance ** 2.5) / 30000);
      gsap.to(icon, {
        scale: 1 + 0.25 * intensity,
        y: -15 * intensity,
        duration: 0.2,
        ease: "power1.out",
      });
    };
  });
};

// WindowWrapper.tsx - HOC for window management
const WindowWrapper = (Component, windowKey) => {
  const Wrapped = (props) => {
    const { focusWindow, windows } = useWindowStore();
    const { isOpen, zIndex, isMaximized } = windows[windowKey];
    
    useGSAP(() => {
      // Draggable functionality
      const [instance] = Draggable.create(el, {
        onPress: () => focusWindow(windowKey),
      });
    });
  };
};

// Welcome.tsx - GSAP text effects
const Welcome = () => {
  const setupTextHover = (container, type) => {
    // Font weight animation based on mouse proximity
    const intensity = Math.exp(-(distance ** 2) / 20000);
    animateLetter(letter, min + (max - min) * intensity);
  };
};
```

### Key Features Implementation

- **Window Management**: Zustand store with immer for immutable updates
- **Dock Animations**: GSAP-powered scale and position animations with exponential distance calculation
- **Font Weight Animation**: Dynamic `fontVariationSettings` with GSAP for interactive text
- **Mouse Interaction**: Distance-based intensity calculation for smooth hover effects
- **State Management**: Centralized window state with focus/z-index/maximize handling
- **Draggable Windows**: GSAP Draggable plugin for window movement
- **Window Wrapper HOC**: Reusable higher-order component for window functionality
- **Path Aliases**: Vite configuration for clean imports (`#components`, `#store`, `#hoc`, `#windows`)
- **Responsive Design**: Desktop-first approach with mobile fallback message
- **Terminal Interface**: Tech stack display with terminal-style UI

### Configuration Files

```typescript
// constants/index.ts - App data
export const dockApps = [...];        // Dock applications
export const locations = {...};       // File system structure
export const WINDOW_CONFIG = {...};   // Initial window states
export const techStack = [...];       // Technology categories
export const blogPosts = [...];       // Blog post data
export const socials = [...];         // Social media links
export const gallery = [...];         // Photo gallery images

// store/window.ts - State management
const useWindowStore = create(immer((set) => ({
  windows: WINDOW_CONFIG,
  nextZIndex: INITIAL_Z_INDEX + 1,
  openWindow: (windowKey, data) => {...},
  closeWindow: (windowKey) => {...},
  focusWindow: (windowKey) => {...},
  minimizeWindow: (windowKey) => {...},
  maximizeWindow: (windowKey) => {...}
})));

// vite.config.ts - Path aliases
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '#components': resolve('src/components'),
      '#constants': resolve('src/constants'),
      '#store': resolve('src/store'),
      '#hoc': resolve('src/hoc'),
      '#windows': resolve('src/windows')
    }
  }
});
```

### Customization Points

```typescript
// Font weights configuration
const FONT_WEIGHTS = {
  subtitle: { min: 300, max: 600, default: 300 },
  title: { min: 400, max: 900, default: 400 },
};

// Dock apps configuration
const dockApps = [
  { id: "finder", name: "Portfolio", icon: "finder.png", canOpen: true },
  { id: "safari", name: "Articles", icon: "safari.png", canOpen: true },
  { id: "photos", name: "Gallery", icon: "photos.png", canOpen: true },
  { id: "contact", name: "Contact", icon: "contact.png", canOpen: true },
  { id: "terminal", name: "Skills", icon: "terminal.png", canOpen: true },
  { id: "trash", name: "Archive", icon: "trash.png", canOpen: false },
];

// Window configuration
const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximized: false },
};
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
| Mobile responsiveness | Intentional   | Desktop/tablet only message |
| Font loading delay    | Investigating | Preload Georama font        |
| GSAP cleanup          | Fixed         | Proper useGSAP cleanup      |
| Window positioning    | Fixed         | Draggable positioning       |
| Gallery images        | Placeholder   | Using sample images         |
| Window resize         | Minor         | Fixed window dimensions     |

---

<div align="center">
  <h3>Made With 💗 by BlaZe</h3>
  <p><em>Bringing macOS magic to the web</em></p>
  
  [![GitHub stars](https://img.shields.io/github/stars/username/macos-portfolio?style=social)](https://github.com/username/macos-portfolio)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
</div>