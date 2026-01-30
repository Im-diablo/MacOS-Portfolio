# Changelog

All notable changes to the MacOS Portfolio project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2025-01-XX

### Added
- WindowWrapper HOC for reusable window management
- Draggable windows with GSAP Draggable plugin
- Terminal window component with tech stack display
- Window maximize/minimize functionality
- WindowControls component for window actions
- Enhanced window state management with Zustand
- Complete project structure with hoc/ and windows/ folders
- Comprehensive constants for portfolio data (locations, techStack, socials, gallery)
- Advanced GSAP animations for dock hover effects
- Font weight animations with mouse proximity detection
- Path aliases for all major directories (#components, #store, #hoc, #windows)
- Tooltip integration with react-tooltip
- Lucide React icons for UI elements

### Changed
- Enhanced dock animations with exponential distance calculations
- Improved window management with focus/z-index handling
- Updated font weight configurations for better text effects
- Refined component architecture with better separation of concerns
- Enhanced TypeScript types and interfaces

### Fixed
- GSAP cleanup with proper useGSAP hooks
- Window positioning and draggable functionality
- Component export structure and imports
- Animation performance and smooth transitions

## [1.0.0] - 2024-01-XX

### Added
- Initial project setup with React, TypeScript, and Vite
- MacOS-inspired navigation bar component
- Responsive design with Tailwind CSS
- Google Fonts integration (Georama and Roboto Mono)
- Path aliases for cleaner imports
- Comprehensive project documentation
- Basic navigation structure
- Desktop wallpaper and styling
- Project foundation and build setup

### Changed
- Converted JavaScript constants to TypeScript
- Moved Google Fonts from CSS imports to HTML links
- Updated TypeScript configuration with path aliases

### Fixed
- CSS import order issues with PostCSS
- TypeScript declaration file errors
- Import path resolution for constants

---

## Types of Changes

- **Added** for new features
- **Changed** for changes in existing functionality
- **Deprecated** for soon-to-be removed features
- **Removed** for now removed features
- **Fixed** for any bug fixes
- **Security** in case of vulnerabilities