# NovaPlay

Steam-like React final project with a game store, catalog filters, game detail pages, user library, and community activity.

## Features

- 4 full pages: Home, Store, Game Details, Library, Community
- React Router navigation with GitHub Pages friendly hash routing
- TypeScript mock API with typed game entities
- Store search by title, studio, and tags
- Filters by genre, platform, and price
- Sorting by featured, price, rating, and release year
- Grid and list catalog view modes
- Wishlist and cart logic saved in localStorage
- Language switcher for Kazakh, English, and Russian
- Dark and light theme switcher saved in localStorage
- Cart page with order summary and remove item actions
- Game detail pages with reviews and system requirements
- User review form with saved reviews
- Wishlist page, compare page, and profile page
- Mock profile login/logout and editable player profile
- Toast notifications for cart, wishlist, compare, review, install, and profile actions
- Checkout modal with purchase confirmation
- Game screenshot gallery and tabbed detail sections
- Recently viewed games tracking
- Achievements list with locked/unlocked states
- Library search, genre filter, playtime sorting, and install progress simulation
- Responsive dark UI inspired by game storefronts

## Stack

- React
- TypeScript
- Vite
- React Router
- Lucide React

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## GitHub Pages Deploy

1. Create a GitHub repository.
2. Push this project to the repository.
3. Run:

```bash
npm run deploy
```

4. In GitHub, open repository settings and make sure Pages uses the `gh-pages` branch.

The app uses `HashRouter` and `base: './'`, so it works on GitHub Pages project URLs.
