# 🚀 AI Portfolio

Welcome to **AI Portfolio** – a cutting-edge, full-stack web application built with **Nuxt 4**, designed to showcase
your projects, skills, and AI-powered features in a sleek, modern interface. This project leverages Nuxt's powerful SSR
(Server-Side Rendering) capabilities to deliver fast, SEO-friendly experiences, combined with a robust server-side API
for dynamic content.

## ✨ Features

- **Modern UI**: Styled with Tailwind CSS for a responsive, beautiful design
- **Interactive Components**: Vue 3 components for dynamic user interactions
- **Server-Side API**: Nitro-powered backend for handling chat and document retrieval
- **TypeScript Support**: Fully typed for better development experience
- **Icon Integration**: Seamless icon management with Nuxt Icon
- **Font Optimization**: Automatic font loading and optimization

## 🏗️ Project Architecture

This project is built on **Nuxt 4**, a progressive Vue.js framework that simplifies full-stack development. Here's a
quick overview of how it works:

### Frontend (Client-Side)

- **Pages**: Located in `app/pages/`, these are file-based routes that Nuxt auto-generates
- **Components**: Reusable Vue components in `app/components/` (e.g., Sidebar, ChatBox, ProjectGrid)
- **Assets**: Styles, icons, and static files in `app/assets/`
- **Composables**: Custom Vue composables for shared logic in `app/composables/`

### Backend (Server-Side)

- **API Routes**: Server API endpoints in `server/api/` using Nuxt's Nitro server
- **Documents**: Markdown files in `server/documents/` for content management
- **Runtime Config**: Environment variables handled securely via `runtimeConfig`

Nuxt handles the routing, SSR, and API integration seamlessly, allowing you to build both the frontend and backend in a
single project. The app renders pages on the server for better performance and SEO, while client-side hydration adds
interactivity.

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Installation

Install dependencies using your preferred package manager:

```bash
# pnpm (recommended)
pnpm install

# npm
npm install
```

### Environment Setup

Copy the example environment file and configure your variables:

```bash
cp .env.example .env
```

Add your API keys and configuration as needed (e.g., OpenRouter API key for AI features).

### Development

Start the development server on `http://localhost:3000`:

```bash
# pnpm
pnpm dev

# npm
npm run dev
```

The app will hot-reload as you make changes. Nuxt's dev server provides fast feedback and automatic routing.

### Building for Production

Build the application for production:

```bash
# pnpm
pnpm build

# npm
npm run build
```

### Preview Production Build

Locally preview the production build:

```bash
# pnpm
pnpm preview

# npm
npm run preview
```

## 📁 Project Structure

```
ai-portfolio/
├── app/                    # Frontend application
│   ├── assets/            # Static assets (CSS, icons)
│   ├── components/        # Vue components
│   ├── composables/       # Vue composables
│   ├── pages/             # File-based routes
│   └── app.vue            # Root component
├── server/                # Backend API
│   ├── api/               # API routes
│   └── documents/         # Markdown content
├── public/                # Public static files
├── nuxt.config.ts         # Nuxt configuration
└── package.json           # Dependencies and scripts
```

## 🚀 Deployment

For deployment options, check out the [Nuxt deployment documentation](https://nuxt.com/docs/getting-started/deployment).
Popular choices include Vercel, Netlify, or any Node.js hosting platform.

## 📚 Learn More

- [Nuxt Documentation](https://nuxt.com/docs/getting-started/introduction)
- [Vue 3 Guide](https://vuejs.org/guide/introduction.html)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

Built with ❤️ using Nuxt 4
