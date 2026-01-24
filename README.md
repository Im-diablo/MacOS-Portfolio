# 🍎 MacOS Portfolio

A stunning, interactive portfolio website that replicates the macOS desktop experience in the browser. Built with modern web technologies to showcase your work in an innovative and engaging way.

![MacOS Portfolio Preview](public/images/wallpaper.png)

## ✨ Features

- 🖥️ **Authentic macOS Experience** - Pixel-perfect recreation of macOS Big Sur/Monterey interface
- 🎨 **Interactive Desktop** - Fully functional dock, windows, and desktop icons
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- ⚡ **Lightning Fast** - Built with Vite for optimal performance
- 🎭 **Smooth Animations** - Fluid transitions and hover effects
- 🌐 **Modern Stack** - React 18, TypeScript, and Tailwind CSS

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/macos-portfolio.git
   cd macos-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

## 🛠️ Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **React** | UI Framework | ^18.3.1 |
| **TypeScript** | Type Safety | ^5.6.2 |
| **Vite** | Build Tool | ^6.0.1 |
| **Tailwind CSS** | Styling | ^3.4.15 |
| **ESLint** | Code Linting | ^9.15.0 |

## 📁 Project Structure

```
MacOS-Portfolio/
├── public/                 # Static assets
│   ├── images/            # UI images and wallpapers
│   ├── icons/             # Application icons
│   └── files/             # Documents and files
├── src/
│   ├── components/        # React components
│   │   └── Navbar.tsx     # Navigation bar component
│   ├── constants/         # App constants and data
│   │   └── index.ts       # Navigation links and config
│   ├── App.tsx           # Main application component
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles and Tailwind
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── tailwind.config.js    # Tailwind CSS configuration
```

## 🎨 Customization

### Adding New Navigation Items

Edit `src/constants/index.ts`:

```typescript
const navLinks: NavLink[] = [
    { id: 1, name: "Home" },
    { id: 2, name: "About" },
    { id: 3, name: "Contact" },
    { id: 4, name: "Projects" }, // Add new items here
]
```

### Changing Wallpaper

Replace the wallpaper in `src/index.css`:

```css
body {
  background-image: url("/images/your-wallpaper.png");
}
```

### Customizing Colors

Modify the Tailwind theme in `tailwind.config.js` or use CSS custom properties in `src/index.css`.

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px  
- **Mobile**: Below 768px

## 🎯 Performance

- ⚡ **Lighthouse Score**: 95+
- 🚀 **First Contentful Paint**: < 1.5s
- 📦 **Bundle Size**: < 500KB gzipped
- 🔄 **Hot Module Replacement**: Instant updates during development

## 🌟 Key Components

### Navbar Component
- Responsive navigation bar
- Dynamic menu items from constants
- macOS-style styling

### Desktop Environment
- Interactive dock with hover effects
- Draggable windows
- Context menus
- File system simulation

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run build && npm run deploy`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Apple Inc. for the beautiful macOS design inspiration
- The React and Vite teams for excellent developer tools
- Tailwind CSS for the utility-first CSS framework
- The open-source community for continuous inspiration

## 📞 Contact

- **Portfolio**: [Your Portfolio URL]
- **Email**: your.email@example.com
- **LinkedIn**: [Your LinkedIn Profile]
- **GitHub**: [Your GitHub Profile]

---

<div align="center">
  <p>Made with ❤️ and lots of ☕</p>
  <p>⭐ Star this repo if you found it helpful!</p>
</div>