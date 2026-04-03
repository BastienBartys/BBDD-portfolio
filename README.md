# My portfolio

This is the repository for **my portfolio**.

## Directive

- **Personal**: Use components I've designed and represent me.
- **Interactive**: Custom animated components to make it alive.
- **Human**: AI integration fed with context about me and my work.

## Project Architecture

This project is built on **Nuxt 4**, a progressive Vue.js framework that simplifies full-stack development.  
Here's how it works:

### Frontend (Client-Side)

- **Pages**: Located in `app/pages/`, these are file-based routes that Nuxt auto-generates
- **Components**: Reusable Vue components in `app/components/` (Header, Hero, etc)
- **Assets**: Styles, icons, and static files in `app/assets/`
- **Composables**: Custom Vue composables for shared logic in `app/composables/`

### Backend (Server-Side)

- **API Routes**: Server API endpoints in `server/api/` using Nuxt's Nitro server
- **Documents**: Markdown files in `server/documents/` for content management
- **Runtime Config**: Environment variables handled securely via `runtimeConfig`

Nuxt handles the routing, SSR, and API integration seamlessly.  
The app renders pages on the server for better performance and SEO, while client-side hydration adds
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

Pushing to github will automatically put the latest version in prod thanks to vercel auto-build.

## Project Structure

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

## Deployment

For deployment options, check out the [Nuxt deployment documentation](https://nuxt.com/docs/getting-started/deployment).
Popular choices include Vercel, Netlify, or any Node.js hosting platform.

## Learn More

- [Nuxt Documentation](https://nuxt.com/docs/getting-started/introduction)
- [Vue 3 Guide](https://vuejs.org/guide/introduction.html)
- [Tailwind CSS](https://tailwindcss.com/docs)