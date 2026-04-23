# BrandAssetsForge

> A modern web application for generating all relevant dimensions, file sizes and formats from a single logo vector file.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://brand-assets-forge.vercel.app)
[![Built with React](https://img.shields.io/badge/built%20with-React-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [What Gets Generated](#what-gets-generated)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Development](#development)
- [Building for Production](#building-for-production)
- [Project Structure](#project-structure)
- [Scripts](#scripts)
- [Configuration](#configuration)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

**BrandAssetsForge** is a comprehensive brand asset generation tool designed to help you effortlessly generate all necessary dimensions, file formats, and sizes from a single SVG logo file. Whether you're building a web application, mobile app, PWA, or any digital product, this tool automatically creates optimized assets for every platform and use case.

Simply upload your SVG logo, configure your preferences, and instantly get favicons, OG images, PWA icons, Apple touch icons, Windows tiles, multi-size logos, and more—all generated client-side with no server uploads.

The application is deployed and live at [brand-assets-forge.vercel.app](https://brand-assets-forge.vercel.app).

## ✨ Features

- **Multi-Format Support**: Generate PNG, WebP, AVIF, and SVG formats from your vector logo
- **Responsive Logo Sizes**: Create logos at multiple widths with automatic aspect ratio preservation
- **Favicon Generation**: Generate all favicon sizes (16x16, 32x32) with optional .ico file creation
- **PWA Icons**: Create Progressive Web App icons with mask-safe zones and padding configuration
- **Apple Touch Icons**: Generate iOS-ready 180×180 touch icons
- **Windows Tiles**: Create Small (71×71), Medium (150×150), Wide (310×150), and Large (310×310) tiles
- **Social Media**: Generate Open Graph and Twitter Card preview images at perfect dimensions
- **Square Logos**: Create square logo variations at multiple sizes
- **Maskable Icons**: Generate adaptive icons with configurable padding for modern Android devices
- **Dark Mode Support**: Seamless theme switching with next-themes
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Client-Side Processing**: All generation happens in your browser—no data leaves your machine
- **Batch Download**: ZIP export with organized folder structure and manifest.json
- **Form Validation**: Robust configuration with React Hook Form and Zod validation
- **Real-time Feedback**: Progress tracking with animated feedback
- **Dynamic Configuration**: Toggle asset types on/off, customize dimensions and formats on the fly

## 🎨 What Gets Generated

A typical generation from a single SVG produces:

### Logos
- 6 responsive sizes (94×94, 187×187, 374×374, 750×750, 1500×1500, 3000×3000)
- PNG, WebP, and AVIF formats for each size
- Optional SVG preservation

### Favicons
- 16×16 and 32×32 PNG files
- Combined .ico file

### Square Logos
- 128×128, 256×256, 512×512 square variants
- Multiple formats (PNG, WebP, AVIF)

### Social Media
- Open Graph image (1200×630)
- Twitter Card (1200×600)

### PWA Assets
- 192×192, 256×256, 384×384, 512×512 icons
- Optimized for Progressive Web Apps

### Platform-Specific
- **Apple**: 180×180 touch icon
- **Android**: Maskable icons (192×192, 512×512) with safe-zone padding
- **Windows**: Small, Medium, Wide, and Large tile designs

### Output Format
All assets are packaged into a single ZIP file with:
- Organized folder structure by asset type
- manifest.json with PWA configuration
- Ready-to-use in your project

## 🛠️ Tech Stack

### Frontend Framework
- **React 18.3**: Modern UI library with hooks support
- **TypeScript**: Type-safe JavaScript for better development experience
- **Vite**: Lightning-fast build tool and development server

### UI & Styling
- **Shadcn UI**: High-quality, accessible component library built on Radix UI
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Framer Motion**: Animation library for smooth, interactive experiences
- **Lucide React**: Beautiful SVG icon library

### State Management & Data
- **React Query**: Powerful data synchronization and caching library
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation

### Image & File Processing
- **Canvas API**: Browser-native image rendering and conversion
- **jszip**: ZIP file creation for batch exports
- **React Dropzone**: File upload and drag-drop handling

### Additional Libraries
- **React Router**: Client-side routing (v6.30)
- **Next Themes**: Theme management (light/dark mode)
- **Sonner**: Beautiful toast notifications
- **Date-fns**: Modern date utility library
- **React Resizable Panels**: Resizable UI panels
- **Embla Carousel**: Carousel component library
- **CMDk**: Command menu and command palette

### Development Tools
- **ESLint**: Code quality and consistency
- **Vitest**: Unit testing framework
- **Playwright**: E2E testing framework
- **Lovable Tagger**: Component tagging during development

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 16 or higher
- **npm** or **yarn**: Package manager

### Clone the Repository

```bash
git clone https://github.com/karangupta8/BrandAssetsForge.git
cd BrandAssetsForge
```

## 📦 Installation

Install project dependencies:

```bash
npm install
# or
yarn install
```

## 💻 Development

Start the development server with hot module replacement:

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:8080` with HMR enabled.

### Linting

Check code quality and fix issues:

```bash
npm run lint
# or
yarn lint
```

## 🏗️ Building for Production

### Production Build

Create an optimized production build:

```bash
npm run build
# or
yarn build
```

The optimized output will be generated in the `dist` directory.

### Development Build

Create a development build (useful for debugging):

```bash
npm run build:dev
# or
yarn build:dev
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
# or
yarn preview
```

## 🧪 Testing

### Run Tests Once

Execute all tests with Vitest:

```bash
npm run test
# or
yarn test
```

### Watch Mode

Run tests in watch mode for continuous development:

```bash
npm run test:watch
# or
yarn test:watch
```

## 📁 Project Structure

```
BrandAssetsForge/
├── src/                      # Source code
│   ├── components/          # Reusable React components
│   │   ├── UploadZone       # SVG upload handler
│   │   ├── ConfigPanel      # Asset generation configuration
│   │   ├── AssetGrid        # Generated assets display
│   │   └── ProgressBar      # Generation progress tracking
│   ├── pages/              # Page components
│   │   └── Index.tsx       # Main application page
│   ├── lib/                # Utility functions and helpers
│   │   ├── generator.ts    # Asset generation engine
│   │   ├── config.ts       # Configuration types and defaults
│   │   ├── ico-generator   # ICO file creation
│   │   └── zip-builder     # ZIP packaging utility
│   ├── hooks/              # Custom React hooks
│   ├── styles/             # Global styles
│   └── App.tsx             # Main application component
├── public/                  # Static assets
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── package.json            # Dependencies and scripts
├── eslint.config.mjs       # ESLint configuration
└── README.md               # This file
```

## 📝 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run build:dev` | Build in development mode |
| `npm run lint` | Run ESLint to check code quality |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |

## ⚙️ Configuration

### TypeScript

TypeScript configuration is split into multiple files:
- `tsconfig.json`: Main TypeScript configuration
- `tsconfig.app.json`: Application-specific settings
- `tsconfig.node.json`: Node/build tool settings

Path aliases are configured to use `@/*` for imports from the `src` directory.

### Tailwind CSS

Tailwind CSS is configured with:
- Animated utilities via `tailwindcss-animate`
- Typography plugin via `@tailwindcss/typography`
- Autoprefixing via PostCSS

### Vite

Vite is configured with:
- React SWC plugin for faster builds
- Path alias for cleaner imports
- Lovable component tagging in development mode
- Port 8080 for development server

### Asset Generation Configuration

The default configuration generates 30+ assets from a single SVG:

```typescript
{
  logo: { enabled: true, widths: [94, 187, 374, 750, 1500, 3000] },
  favicon: { enabled: true, sizes: [16, 32], ico: true },
  formats: { png: true, webp: true, avif: false, svg: false },
  openGraph: { enabled: true, width: 1200, height: 630 },
  twitter: { enabled: true, width: 1200, height: 600 },
  pwa: { enabled: true, sizes: [192, 256, 384, 512] },
  apple: { enabled: true, size: 180 },
  maskable: { enabled: true, sizes: [192, 512], padding: 0.2 },
  windows: { enabled: true, tiles: { small: 71, medium: 150, wide: [310, 150], large: 310 } },
  square: { enabled: true, sizes: [128, 256, 512] },
  background: "transparent"
}
```

All settings are fully customizable through the UI.

## 🌐 Language Composition

- **TypeScript**: 97.6% - Primary language
- **CSS**: 1.4% - Styling
- **Other**: 1% - Configuration and misc

## 🔐 Security & Permissions

- 100% client-side processing—no data is sent to any server
- SSH keys and tokens are never committed
- Environment variables should be stored in `.env.local`
- All file processing happens in your browser

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project does not currently have a specified license. Please contact the repository owner for licensing information.

## 🙋 Support

For questions, issues, or suggestions, please open an issue on the [GitHub repository](https://github.com/karangupta8/BrandAssetsForge/issues).

---

**Live Application**: [brand-assets-forge.vercel.app](https://brand-assets-forge.vercel.app)

**Repository**: [github.com/karangupta8/BrandAssetsForge](https://github.com/karangupta8/BrandAssetsForge)

Made with ❤️ by [karangupta8](https://github.com/karangupta8)
