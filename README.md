# MiniStore — Expo + React Native demo store

MiniStore is a compact example React Native app built with Expo and Expo Router that demonstrates common mobile app patterns: tab navigation, modal details, persistent favorites.

It uses TypeScript, React Hooks and Context, and pulls product data from FakeStoreAPI (https://fakestoreapi.com).

---

## Key features

- Browse a product list fetched from FakeStoreAPI
- Product details open in a modal overlay
- Add / remove favorites (persisted using AsyncStorage)
- Built with Expo Router (file-based routing), TypeScript, and React Context

## Quick start

Requirements: Node.js, npm, and the Expo CLI stack (native emulators are optional).

Install dependencies and start the dev server:

```powershell
npm install
npx expo start --web
```

Open the URL or scan the QR code from the Expo CLI to run on a device/simulator.

Tip: `npx expo start` launches the same server with more run targets (iOS/Android/dev clients).

## How it works (short)

- Routing: Files in `app/` correspond to routes — tabs are defined in `app/(tabs)/_layout.tsx`.
- Home & list: `app/(tabs)/index.tsx` fetches products and renders `ProductCard` components.
- Details: product details are shown in modal screens registered in `app/_layout.tsx`.
- Favorites: Saved to AsyncStorage and exposed via `context/FavoritesContext.tsx` — every screen gets the provider from the root layout.
- Theme: `context/ThemeContext.tsx` stores user preference and the Profile screen toggles it.

## Development notes

- The app fetches real sample data from https://fakestoreapi.com (no local mock required).
- To inspect the code, start at the `app/` directory and follow file-based routes.
- Useful code paths:
  - `app/(tabs)/index.tsx` — Home / browse
  - `app/details.tsx` — details modal
  - `context/FavoritesContext.tsx` — favorites storage & API
  - `context/ThemeContext.tsx` — theme state & persistence

## Contributing

This repo is designed as a small learning example. Contributions and improvements are welcome — please open issues or PRs for:

- bug fixes or accessibility improvements
- UX polish or styling changes
- tests or CI workflow additions


