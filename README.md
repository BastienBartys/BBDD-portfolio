# AI Portfolio

Working on my custom portfolio. The nightmare of every designer.

A modern, responsive portfolio showcasing AI-powered projects and development work. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

   **Interactive Chat Interface**: AI-powered chat sidebar.
   **Project Showcase**: Grid layout displaying various elements.
   **BB-DD UI**: Clean, professional design with smooth animations.

## Tech Stack

   **Framework**: Next.js 14
   **Language**: TypeScript
   **Styling**: Tailwind CSS
   **Icons**: Lucide React
   **State Management**: React Hooks

## Project Structure

```
AI-portfolio/
├── components/           # Reusable UI components
│   ├── ChatInput/       # Message input component
│   ├── ChatMessage/     # Individual chat message
│   ├── Layout/          # Page layout wrapper
│   ├── ProjectCard/     # Individual project card
│   ├── ProjectGrid/     # Projects grid layout
│   └── Sidebar/         # Chat sidebar component
├── data/                # Mock data and constants
├── pages/               # Next.js pages
├── styles/              # Global styles
├── types/               # TypeScript type definitions
└── public/              # Static assets
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

- **Projects**: Edit `data/mockData.ts` to add or modify projects
- **Styling**: Modify `styles/globals.css` for global styles
- **Components**: Each component is in its own folder for easy customization