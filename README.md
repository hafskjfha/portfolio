# Developer Portfolio

A modern, responsive, and accessible developer portfolio website built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- **🌐 Internationalization (I18n)**: Full support for English and Korean using `next-intl` with middleware-based routing.
- **🎨 Dark Mode**: Seamless theme switching (Light/Dark/System) powered by `next-themes`.
- **📱 Responsive Design**: Mobile-first approach ensuring great experience on all devices.
- **⚡ Performance**: Built on Next.js 16 App Router for optimal performance and SEO.
- **💅 Styling**: Styled with Tailwind CSS v4 and Shadcn/UI components.
- **📂 Dynamic Content**: Easy management of content via typed data files (`src/data/`).

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Components**: [Shadcn/UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Internationalization**: [next-intl](https://next-intl-docs.vercel.app/)

## Getting Started

### Prerequisites

- Node.js v20.0.0 or later
- npm v9+

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) (or `http://localhost:3000/en`) with your browser to see the result.

### Build

To create a production build:

```bash
npm run build
```

> **Note**: Building requires network access to fetch Google Fonts.

## Project Structure

```
.
├── messages/          # Translation JSON files (en.json, ko.json)
├── public/            # Static assets
├── src/
│   ├── app/
│   │   └── [locale]/  # Localized routes (Next.js App Router)
│   ├── components/    # Reusable UI components
│   ├── data/          # Content data (projects, personal info)
│   ├── i18n/          # I18n configuration (routing, request)
│   ├── lib/           # Utilities
│   └── middleware.ts  # Middleware for locale routing
└── ...
```

## Customization

- **Personal Info**: Update `src/data/personal.ts` to change your name, role, social links, and skills.
- **Projects**: Update `src/data/projects.ts` to add or modify your projects.
- **Translations**: Add or modify keys in `messages/en.json` and `messages/ko.json`.
