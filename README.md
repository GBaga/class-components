# Next.js Star Wars Explorer with AI

A modern web application built with Next.js (App Router), TypeScript, and the Gemini AI API. This project demonstrates Server-Side Rendering (SSR), Static Site Generation (SSG), Internationalization (i18n), and secure integration with Large Language Models.

## Features

- **Master-Detail View:** Browse Star Wars characters fetched from the SWAPI API.
- **Server-Side Rendering (SSR) & SSG:** Optimized performance using Next.js 15 Server Components.
- **Internationalization (i18n):** Full support for English and Georgian languages via `next-intl`.
- **AI Explanations:** Securely generate AI explanations for any character using the `gemini-3.6-flash` model.
- **Security First:** AI prompts are executed strictly via Server Actions to protect API keys and mitigate prompt injection.
- **Testing:** Comprehensive test coverage using Vitest and React Testing Library.

## Prerequisites

- Node.js 18+
- A Google Gemini API Key (available free from [Google AI Studio](https://aistudio.google.com/))

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Copy the example environment file and add your actual Gemini API key.
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` and set your key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   GEMINI_MODEL=gemini-3.6-flash
   ```

3. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `npm run dev` - Starts the Next.js development server
- `npm run build` - Builds the application for production
- `npm run start` - Starts the production server
- `npm run lint` - Runs oxlint to check for code issues
- `npm run test` - Runs the Vitest test suite
- `npm run test:coverage` - Runs tests with coverage reporting

## AI Feature Documentation

For details on how the AI features were planned, implemented, and secured using GitHub Copilot, please see the [Copilot Workflow Plan](docs/ai-feature-plan.md).
