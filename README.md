# Fridge Feast 🍳

Fridge Feast helps you discover delicious recipes based on the ingredients you already have in your fridge. Say goodbye to food waste and hello to culinary creativity — an AI chef suggests recipes and scores their nutritional health.

## Features

- **AI-Powered Recipe Suggestions** — enter your available ingredients and get recipe ideas from an AI chef.
- **Step-by-Step Instructions** — each recipe ships with detailed cooking instructions.
- **Health Analysis** — AI-generated nutritional overview and health score per recipe.
- **Save Your Favorites** — keep a personal collection of recipes you love.
- **Responsive Design** — seamless on desktop and mobile.
- **Modern Minimalist UI** — clean, intuitive interface.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with shadcn/ui
- **AI:** Google Genkit (`@genkit-ai/googleai`) — recipe suggestion + health analysis flows
- **Icons:** Lucide React
- **Hosting config:** `apphosting.yaml` (Firebase App Hosting)

## Project Structure

```
src/
  app/          # Next.js App Router pages
  ai/flows/     # Genkit AI flows (generate-recipe-suggestions, analyze-recipe-health) — server actions
  components/   # UI components
  hooks/        # React hooks
  lib/          # Utilities
docs/
  blueprint.md  # Product blueprint
```

## Quick Start

```bash
npm install
npm run dev        # http://localhost:9002
```

For AI features, set your Google AI credentials in a `.env` file:

```bash
GOOGLE_GENAI_API_KEY=your-key-here
```

Run `npm run genkit:dev` alongside the dev server to serve the AI flows.

## Environment Variables

| Variable              | Required | Description                                  |
|-----------------------|----------|----------------------------------------------|
| `GOOGLE_GENAI_API_KEY`| Yes (for AI features) | Google AI API key used by Genkit flows |

## Deploy Notes

The app uses Next.js server actions (`src/ai/flows/*`), so it needs a Node.js runtime — deploy to Netlify, Vercel, or Firebase App Hosting. Static export is not supported because of the server-side AI flows.

## Built by Girish Lade

Crafted by [Girish Lade](https://ladestack.in) — explore more free tools and projects at [ladestack.in](https://ladestack.in).
