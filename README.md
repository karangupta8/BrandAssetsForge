# BrandAssetsForge

> A modern, intuitive web application for managing and organizing brand assets with ease.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://brand-assets-forge.vercel.app)
[![Built with React](https://img.shields.io/badge/built%20with-React-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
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

**BrandAssetsForge** is a comprehensive brand asset management platform designed to help organizations centralize, organize, and distribute their brand materials. Whether you're managing logos, color palettes, typography guidelines, or marketing collateral, BrandAssetsForge provides a streamlined interface for efficient asset management and collaboration.

The application is deployed and live at [brand-assets-forge.vercel.app](https://brand-assets-forge.vercel.app).

## ✨ Features

- **Asset Organization**: Organize brand assets into logical categories and collections
- **Modern UI**: Clean, intuitive interface built with Shadcn UI components
- **Dark Mode Support**: Seamless theme switching with next-themes
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Form Validation**: Robust form handling with React Hook Form and Zod validation
- **Data Management**: Efficient state management with React Query
- **File Handling**: Built-in support for handling and managing files with jszip
- **Accessibility**: WCAG compliant UI components from Radix UI
- **Real-time Feedback**: Toast notifications with Sonner
- **Dynamic Charts**: Data visualization with Recharts
- **Animation**: Smooth animations powered by Framer Motion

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

### Additional Libraries
- **React Router**: Client-side routing (v6.30)
- **Next Themes**: Theme management (light/dark mode)
- **Sonner**: Beautiful toast notifications
- **Recharts**: Composable charting library
- **jszip**: ZIP file manipulation for batch exports
- **Date-fns**: Modern date utility library
- **React Dropzone**: File upload handling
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
│   ├── pages/              # Page components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions and helpers
│   ├── styles/             # Global styles
│   └── App.tsx             # Main application component
├── public/                  # Static assets
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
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

## 🌐 Language Composition

- **TypeScript**: 97.6% - Primary language
- **CSS**: 1.4% - Styling
- **Other**: 1% - Configuration and misc

## 🔐 Security & Permissions

- SSH keys and tokens are never committed
- Environment variables should be stored in `.env.local`
- Always use authentication when deploying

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
