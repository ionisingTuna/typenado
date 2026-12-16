# TypeNado

A clean, minimalist typing speed test inspired by Monkeytype. One minute, a stream of words, and two numbers that tell you how you did: words per minute and accuracy.

Lovable project: https://lovable.dev/projects/5f282426-34d5-4d47-a266-19c1fc3a2878

## Features

- **60-second typing test** - the timer starts with your first keystroke, and live WPM, live accuracy and a live WPM graph update as you type.
- **Keyboard shortcuts** - press `Esc` to reset the test or `Tab` to restart it.
- **Onboarding tips** - first-run pointers walk you through the test.
- **Landing and Learn More pages** - a short intro to the test and how it works.
- **Local-only** - no account or backend. Signing in is a local toggle, and sign-in and onboarding state live in your browser's localStorage.

## In the codebase, not yet wired into the UI

- Additional test modes: 15/30/60-second timers, 25/50/100-word tests, and custom time or word counts (`src/components/ModeSelector.tsx`).
- A results screen with WPM, accuracy, raw WPM and consistency (`src/components/TestResults.tsx`).
- A stats dashboard with averages, best WPM, a monthly activity heatmap, a 30-day WPM trend and a paginated results table (`src/components/Stats.tsx`).
- A retro CRT display mode with scanlines (`src/components/CrtMode.tsx`).

## Tech stack

- Vite 5, React 18, TypeScript
- Tailwind CSS + shadcn/ui (Radix)
- React Router 6, TanStack Query, Recharts, lucide-react

## Getting started

Requires Node.js and npm.

```sh
# Install dependencies
npm i

# Start the dev server on http://localhost:8080
npm run dev
```

Other scripts:

```sh
npm run build      # production build
npm run build:dev  # development-mode build
npm run lint       # ESLint
npm run preview    # preview the production build
```

## Editing and publishing

Changes made in the [Lovable project](https://lovable.dev/projects/5f282426-34d5-4d47-a266-19c1fc3a2878) are committed to this repo automatically, and pushed changes are reflected in Lovable. You can also clone the repo and work locally as described above.

To publish the live app, open the Lovable project and click Share -> Publish.
