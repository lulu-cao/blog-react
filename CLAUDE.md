# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Start dev server (http://localhost:3000)
npm run dev

# Build for production
npm build

# Start production server
npm start

# Run linter
npm run lint
```

## Architecture

This is a **Next.js 16 App Router** project (not Pages Router) with the following structure:

- **`app/`** — Next.js app directory with layout, pages, and UI components
  - **`app/page.tsx`** — Home page (links to Open-Meteo)
  - **`app/explore/`** — Explore page (placeholder)
  - **`app/rss/`** — RSS page
  - **`app/ui/`** — Reusable UI components
  - **`app/weather/`** — Weather feature components (current, hourly, daily forecasts)
- **`types/index.ts`** — Global TypeScript types (auto-lifted, no import needed)
- **`utils/weather.ts`** — Weather utilities and formatters
- **`globals.css`** — Global Tailwind styles

### Key Features

**Weather Widget** — The main feature. Displays current, hourly (today only), and daily (16-day) forecasts:
- Fetches data from Open-Meteo API using `fetchWeatherApi` from the `openmeteo` package
- User's location via browser geolocation API
- Weather icons and descriptions fetched from external JSON (Gist)
- Accessed via button in the app bar that toggles a collapsible weather panel

**Navigation** — Top app bar with:
- Links to Home, Explore, RSS
- Current weather widget (button in top-right)
- Login toggle with avatar image

## Key Technologies & Patterns

### React Query (TanStack)
- All API calls use `useQuery` with caching
- Uses `skipToken` to skip queries when geolocation not available
- `staleTime: 60 * 60 * 1000` (1 hour) caches are common

### Weather Data & Types
- Weather codes: WMO standard integers (0, 1, 2, 3, 45, 48, 51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86, 95, 96, 99)
- Data stored in `Float32Array` for efficiency (especially daily/hourly arrays with many values)
- Types in `types/index.ts`: `CurrentWeather`, `HourlyWeather`, `DailyWeather`, `KeyedDailyWeather`, `WeatherDescription`, `WeatherDescriptions`
- Time zones hardcoded to "America/Chicago" (see `utils/weather.ts` formatters)

### Styling
This project uses **both TailwindCSS 4 and Material-UI 9 together**:
- MUI for structured components (AppBar, Toolbar, Box, Button, etc.) with `AppRouterCacheProvider`
- TailwindCSS for utility classes (flex, gap, text colors, hover states, etc.)
- Emotion for CSS-in-JS (MUI dependency, not used directly here)
- No CSS modules; all styling is inline or TailwindCSS utilities

### Client vs Server
- Components using browser APIs (geolocation, hooks, event handlers) need `"use client"`
- The app bar and all weather components are client-side
- Metadata and root layout are server-side

## Important Gotchas

1. **Types are global** — Defined in `types/index.ts` but accessible everywhere without imports (Next.js TypeScript config includes them)

2. **Timezone hardcoded** — `dateFormatter` and `timeFormatter` in `utils/weather.ts` are hardcoded to `America/Chicago`. Update these if timezone changes are needed.

3. **Weather icons from external source** — Icon images and descriptions are fetched from a GitHub Gist. If that URL becomes unavailable, the weather widget will show broken images.

4. **UUID for React keys** — Daily weather uses UUID for list keys (instead of index) because the data is keyed separately in `KeyedDailyWeather`

5. **Float32Array indexing** — Weather data (codes, temps) are accessed by numeric index, not properties. `dailyWeatherData.weatherCode[index]` not `dailyWeatherData.weatherCode.date`

6. **Geolocation is async** — The app fetches geolocation on mount and passes it down to components. If geolocation is still empty ({}), queries are skipped with `skipToken`

## Common Tasks

**Adding a new page** — Create `app/[route]/page.tsx` (Next.js App Router auto-routes)

**Fetching weather data** — Copy the pattern from `weather-current.tsx`:
1. Define async function that uses `fetchWeatherApi`
2. Wrap in `useQuery` with `skipToken` conditional
3. Handle `isPending` and `isError` states

**Updating weather display** — Edit `app/weather/` components or the icon/description source in `utils/weather.ts`
