# Chromium Browser Extension

A Chromium browser extension built with React + TypeScript and Vite.

## Project Structure

```
├── public/
│   ├── manifest.json           # Extension manifest (MV3)
│   └── icons/                  # Extension icons
├── src/
│   ├── background/             # Service worker (background script)
│   ├── content/                # Content scripts injected into pages
│   ├── popup/                  # Browser action popup UI
│   ├── options/                # Extension options page
│   ├── components/             # Shared React components
│   ├── hooks/                  # Shared React hooks
│   ├── utils/                  # Shared utility functions
│   ├── types/                  # Shared TypeScript types
│   └── assets/                 # Static assets (images, fonts, etc.)
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
npm run build
```
