# Jacky's Portfolio and Technical Advisory

A minimal, dark-themed portfolio and technical advisory website built with Next.js, Tailwind CSS, and Shadcn UI.

## Overview

This website presents Jacky's development and infrastructure experience, services, and contact options in English, Japanese, and Chinese. The homepage links to chotatsu-mcp, a public IT procurement service for Japan, and the technical advisory page at `/support`. Visitors can discuss their needs through WeChat, LINE, or Telegram, then agree on a payment method. The site does not process payments or bookings.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **GitHub Calendar**: [react-activity-calendar](https://github.com/grubersjoe/react-activity-calendar) + [react-tooltip](https://react-tooltip.com/)
- **Typography**: [Inter](https://fonts.google.com/specimen/Inter)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: Custom CSS animations & [tailwindcss-animate](https://github.com/jamiebuilds/tailwindcss-animate)
- **Testing**: [Jest](https://jestjs.io/) & [React Testing Library](https://testing-library.com/)

## Features

- 🌓 **Dark Mode**: Deep dark theme by default.
- 📊 **GitHub Contributions**: Interactive GitHub contribution graph with lifetime stats.
- **AI Token Activity**: A daily token calendar with the same layout, animation, and tooltips as the GitHub graph.
- ⚡ **Responsive Design**: Optimized for mobile and desktop.
- 🎨 **Minimalist UI**: Clean typography and spacing.
- **Service Directory**: Homepage links to [chotatsu-mcp](https://chotatsu.jacky.jp/) and the technical advisory page.
- 💬 **Technical Advisory**: A dedicated `/support` page with Casual subscriptions, separate consultations, and direct contact options.
- 🌐 **Three Languages**: English, Japanese, and Chinese, with a shared font and language selection through `?lang=en`, `?lang=ja`, or `?lang=zh`.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Production deploys run on **Cloudflare** from the connected Git repository (no manual upload steps in this README).

### AI activity data

The AI calendar fetches the public Token Beats endpoint
`https://token-beats-api.jacky-1a4.workers.dev/v1/public/users/jacky@gcu.co.jp/activity`
without credentials. Deploy that API before this frontend. It must allow
`https://jacky.jp` through CORS and return 365 ascending `{ date, tokens }` entries,
their `{ start, end }` range, and `totalTokens` for the same range. The date range
ends on today in Tokyo; daily totals retain the collector's local date buckets.

GitHub and AI activity use `components/activity-heatmap.tsx`. AI color levels use
quartiles of nonzero days, so one large day does not flatten the rest. A failed or
timed-out request shows an error and keeps the usage-dashboard link available.
For local previews, set `NEXT_PUBLIC_TOKEN_ACTIVITY_URL` to a fixture or development
endpoint that permits the preview origin. Do not include a private API token in
this build-time URL.

## Project Structure

- `app/`: Next.js app router pages and layout.
- `components/`: Reusable UI components (Hero, etc.).
- `lib/`: Utility functions.

## Customization

Service cards are defined in `lib/service-copy.ts`. Profile and plan content is in `lib/advisory-copy.ts`. Fixed advisory prices are in `lib/advisory-pricing.ts`: USD for English, JPY for Japanese, and CNY for Chinese. Service rules and contact labels are in `lib/support-copy.ts`. The `/support/terms` page separates confirmed rules from draft terms and is excluded from indexing while those terms are under review. See [advisory service notes](docs/advisory-launch.md) for the manual payment and booking process.

Styles are defined in `app/globals.css`.

## License

This project is open source and available under the [MIT License](LICENSE).
