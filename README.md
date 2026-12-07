# FrameCraft

> Design Visually. Export Production React Code.

A production-quality visual UI builder for React and Tailwind CSS. Build layouts visually, customize every property, preview instantly, and export clean React + Tailwind code.

![FrameCraft](https://img.shields.io/badge/React-19-blue) ![Next.js](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4-cyan)

## ✨ Features

### 🎨 Visual Design Canvas
- **Infinite canvas** with pan, zoom, and grid
- **Drag & drop components** from library
- **Live preview** with device modes (Desktop, Tablet, Mobile)
- **Smart guides** and snap-to-grid
- **Multi-selection** and bulk operations

### 🧩 Component Library
- 10+ pre-built components (Button, Card, Input, Navbar, Hero, etc.)
- Drag from library or use Command Palette (Ctrl+K)
- Fully customizable properties
- Responsive by default

### 🎯 Visual Property Editor
- **Typography** - Font size, weight, alignment
- **Spacing** - Padding, margin, gap
- **Layout** - Display, flex, grid controls
- **Appearance** - Colors, shadows, borders, radius
- **Effects** - Opacity, blur, transforms
- **Animations** - Hover, tap, viewport effects

### 🌈 8 Premium Themes
- Light
- Dark
- Glass (Glassmorphism)
- Midnight (Deep purple)
- Aurora (Northern lights)
- Cyber (Neon futuristic)
- Sunset (Warm gradient)
- Ocean (Calm blue)

### 💾 Code Export
- **React + Tailwind** - Production-ready TSX
- **HTML** - Standalone HTML with Tailwind CDN
- **Monaco Editor** integration with syntax highlighting
- Copy to clipboard or download as file

### ⚡ Premium Interactions
- Magnetic hover effects
- Glass morphism cards
- Animated gradients
- Smooth transitions
- Micro-animations
- Keyboard shortcuts

### ⌨️ Keyboard Shortcuts
- `Ctrl/Cmd + K` - Command Palette
- `Ctrl/Cmd + Z` - Undo
- `Ctrl/Cmd + Shift + Z` - Redo
- `Ctrl/Cmd + D` - Duplicate
- `Delete` - Delete selected
- `Ctrl/Cmd + Scroll` - Zoom
- `Space + Drag` - Pan canvas

### 🏗️ Architecture
- Feature-based structure
- Zustand for state management
- React Hook Form + Zod validation
- Framer Motion animations
- Radix UI primitives
- Clean, maintainable code

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ and npm

### Installation

```bash
# Install dependencies (this will install the correct Tailwind CSS v3)
npm install

# If you see any peer dependency warnings, you can safely ignore them
# or run with --legacy-peer-deps if needed:
npm install --legacy-peer-deps

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

**Important:** If styles are not loading:
1. Stop the dev server (Ctrl+C)
2. Delete `.next` folder: `rm -rf .next` (or `rmdir /s /q .next` on Windows)
3. Run `npm install` again to ensure Tailwind CSS v3 is installed
4. Start dev server: `npm run dev`
5. Hard refresh browser (Ctrl+Shift+R)

## 📁 Project Structure

```
framecraft/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page (Editor)
│   └── globals.css        # Global styles & themes
├── components/
│   └── ui/                # Reusable UI components
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Dialog.tsx
│       ├── Accordion.tsx
│       └── ...
├── features/
│   └── editor/
│       └── components/    # Editor-specific components
│           ├── EditorLayout.tsx    # Main layout
│           ├── Canvas.tsx          # Infinite canvas
│           ├── CanvasElement.tsx   # Draggable elements
│           ├── Toolbar.tsx         # Top toolbar
│           ├── LeftSidebar.tsx     # Components & layers
│           ├── RightSidebar.tsx    # Properties panel
│           ├── StyleEditor.tsx     # Visual style editor
│           ├── CommandPalette.tsx  # Cmd+K menu
│           ├── ThemeSelector.tsx   # Theme switcher
│           └── ExportDialog.tsx    # Code export
├── store/
│   └── useCanvasStore.ts  # Zustand state management
├── providers/
│   ├── ThemeProvider.tsx  # Theme context
│   └── ToastProvider.tsx  # Toast notifications
├── utils/
│   ├── cn.ts              # Tailwind merge utility
│   └── codeGenerator.ts   # React/HTML code generation
└── types/
    └── components.ts      # Component definitions
```

## 🎯 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **State:** Zustand + Immer
- **Forms:** React Hook Form + Zod
- **UI Components:** Radix UI
- **Icons:** Lucide React
- **Drag & Drop:** dnd-kit
- **Code Editor:** Monaco Editor
- **Layout:** React Resizable Panels

## 🎨 Design Philosophy

FrameCraft follows the design language of modern SaaS products like:
- Figma
- Framer
- Linear
- Vercel
- Arc Browser
- Raycast

Every interaction is intentional, every animation is purposeful, and every pixel is crafted with care.

## 🧪 Development

### Component Structure
Each component follows a consistent pattern:
1. Import dependencies
2. Define types/interfaces
3. Component implementation with hooks
4. Event handlers
5. Return JSX with proper accessibility

### State Management
- **Canvas elements** - Managed by Zustand
- **UI state** - Local component state
- **Theme** - React Context
- **Forms** - React Hook Form

### Code Style
- Functional components with hooks
- TypeScript strict mode
- Tailwind utility classes
- Meaningful variable names
- Clean architecture principles

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🙏 Credits

Built with modern web technologies and inspired by the best design tools in the industry.

---

**Made with ❤️ for designers and developers**
