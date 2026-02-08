<div align="center">

# HT.

### Hatem Telli — Portfolio

A modern, animated, and fully internationalized developer portfolio built with Next.js 16, Tailwind CSS 4, and Framer Motion.

**[thodz.site/hatem](https://thodz.site/hatem)**

</div>

---

## Preview

> Full-Stack Developer & Digital Craftsman — Building beautiful, performant, and secure digital solutions.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS 4 |
| **Animations** | Framer Motion, Three.js, Lenis |
| **i18n** | next-intl (English, French, Arabic with RTL) |
| **Theming** | next-themes (Light / Dark) |
| **AI Chat** | OpenRouter API (DeepSeek) |
| **Email** | EmailJS |

## Features

- **Animated UI** — Custom cursor, particle background, magnetic buttons, scroll reveals, tilt cards, and text scramble effects
- **AI Assistant** — Embedded chatbot powered by OpenRouter that answers questions about Hatem's skills and experience
- **Internationalization** — Full i18n support for English, French, and Arabic (RTL) across every component
- **Dark / Light Mode** — System-aware theme toggle with smooth transitions
- **Responsive** — Mobile-first design with adaptive navigation
- **Performance** — Dynamic imports, lazy loading, and SSR/SSG optimizations

## Project Structure

```
src/
├── app/
│   ├── [locale]/        # i18n route — layout + page
│   └── api/chat/        # AI chat API route
├── components/
│   ├── animations/      # CustomCursor, ParticleBackground, TextScramble, etc.
│   ├── layout/          # Navbar, Footer, LanguageSwitcher, ThemeToggle
│   ├── sections/        # Hero, About, Skills, Projects, Contact
│   └── ui/              # AiChat, Skeleton, TiltCard, ScrollReveal
├── i18n/                # Routing, navigation, request config
└── middleware.ts        # Locale detection middleware
messages/
├── en.json              # English translations
├── fr.json              # French translations
└── ar.json              # Arabic translations
```

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your OPENROUTER_API_KEY, EmailJS keys, etc.

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `OPENROUTER_API_KEY` | API key for the AI chat assistant |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |

## Build

```bash
npm run build
npm start
```

## License

This project is personal and not open for redistribution.

---

<div align="center">

Made with passion by **[Hatem Telli](https://github.com/tellihatem)**

</div>
