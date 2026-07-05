# Carmpare — Design Spec

## Overview

A car comparison website replicating versus.com's UI and comparison experience. Hosted on GitHub Pages as a static site. Users browse, search, and compare cars side-by-side with bar charts, spec tables, and radar charts.

## Scope

- **Market:** US market, new cars (2020–2026 model years)
- **Scale:** ~2,000 car variants across ~50 manufacturers
- **Hosting:** GitHub Pages (enterprise account), static export only

## Architecture

```
┌────────────────────────────────────────────┐
│            GitHub Pages (static)            │
│                                            │
│  /index.html          — Homepage + search  │
│  /compare/[a]-vs-[b]  — Comparison pages   │
│  /car/[slug]          — Car detail page    │
│  /category/[cat]      — Category browser   │
│  /data/cars.json      — Car database       │
│  /data/images/        — Car images         │
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│          Data Pipeline (Python)             │
│                                            │
│  NHTSA VPIC API ───┐                       │
│                    ├─► merge ──► cars.json  │
│  fueleconomy.gov ──┘      │               │
│  API + CSV dumps          │               │
│                           ▼                │
│                    image scraper            │
│                    (Wikimedia/Unsplash)     │
└────────────────────────────────────────────┘
```

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Frontend | React 19 + Vite | Fast builds, small bundles, great DX |
| Routing | React Router v7 (HashRouter) | Required for GitHub Pages SPA |
| Styling | Tailwind CSS v4 | Utility-first, small CSS output |
| Charts | Recharts + custom SVG radar | Recharts for bar charts; hand-rolled radar for design control |
| Icons | Lucide React | Lightweight, tree-shakeable |
| Data | Static JSON (`/data/cars.json`) | No backend needed |
| Images | Scraped + optimized WebP | Matches versus.com card aesthetic |
| Deploy | `gh-pages` + GitHub Actions | Push-to-deploy |

## Pages

### 1. Homepage (`/`)

- **Hero:** Search bar (autocomplete as you type), tagline, popular category chips
- **Trending grid:** Masonry-like comparison cards (product image + comparison title), variable-size tiles
- **Category browser:** Tiles for Sedan, SUV, Truck, Electric, Hybrid, Sports, Luxury
- **Footer:** About, categories list, data attribution

### 2. Search Results (`/search?q=camry`)

- Suggestion dropdown as user types
- Results show car name, year range, image, key specs (HP, MPG, class)
- Click navigates to car detail or directly to compare if 2+ selected

### 3. Comparison Page (`/compare/toyota-camry-vs-honda-accord`)

Replicates versus.com comparison page exactly:

```
┌──────────────────────────────────────────────┐
│  [Car A image]     VS     [Car B image]       │  Hero
│  Toyota Camry              Honda Accord       │
│  2025 · XSE · 2.5L        2025 · Touring·1.5T │
│                                              │
│  🏆 8/12 specs won        🏆 4/12 specs won   │  Score cards
├──────────────────────────────────────────────┤
│  Why is Camry better than Accord?             │  TLDR
│  ✓ Better combined MPG (52 vs 48)             │  (collapsible)
│  ✓ Lower annual fuel cost                     │
│  ✓ More horsepower                            │
├──────────────────────────────────────────────┤
│  💰 Pricing             Camry       Accord    │
│  MSRP                   $28,400     $27,895   │
│  Annual fuel cost       $950        $1,100    │
├──────────────────────────────────────────────┤
│  ⭐ Ratings              Camry       Accord    │  (if we source ratings)
│  Performance        ███ 8.7/10   ██░ 8.2/10   │
│  Fuel Economy       ███ 9.1/10   ██░ 8.8/10   │
├──────────────────────────────────────────────┤
│  ⚡ Performance          Camry       Accord    │
│  ────────────────────────────────────────────│
│  Horsepower        ██████████ 203 ████████ 192│  Left bar longer
│  Torque (lb-ft)    ████████ 184   █████████ 192│  Right bar longer
│                                   ✓           │  Winner gets ✓
│  Engine (L)         ██████████ 2.5 ██████ 1.5 │
│  Cylinders          ██████ 4       ██████ 4   │  Equal = neutral
│                                              │
│  ⛽ Efficiency           Camry       Accord    │
│  ────────────────────────────────────────────│
│  City MPG          ████████ 28   █████████ 29✓│
│  Highway MPG       ████████ 37   █████████ 38✓│
│  Combined MPG      ████████ 32   █████████ 33✓│
│  CO2 (g/mi)        ██████ 280 ✓  █████████ 300│  Lower CO2 = better
│                                              │
│  📐 Dimensions          Camry       Accord     │
│  ────────────────────────────────────────────│
│  Length (in)       ██████████ 192 █████████ 196│
│  Curb Weight (lbs) ██████████ 3340 ████████ 3235│
│  Seating             5              5          │
│                                              │
│  🛡️ Safety             Camry       Accord     │
│  ────────────────────────────────────────────│
│  Front Airbags     ✔              ✔            │  Boolean features
│  Side Airbags      ✔              ✔            │
│  Knee Airbags      ✔              ✖            │
│  ABS               ✔              ✔            │
├──────────────────────────────────────────────┤
│  🎯 Radar Chart                                │
│  [Hexagonal chart: HP, MPG, Price, Weight,     │
│   Cargo, Emissions]                            │
├──────────────────────────────────────────────┤
│  Related Comparisons                           │
│  [Camry vs Sonata] [Accord vs Altima] ...      │
└──────────────────────────────────────────────┘
```

#### Spec Bar Logic

For each numeric spec:
- Find the max value between the two cars
- Each bar's width = (value / maxValue) × 100%
- Winner (better value) gets a green ✓
- For inverse metrics (CO2, weight, price), lower is better
- Equal values = neutral (no winner marker), both bars same width

#### Spec Grouping

Specs are grouped into collapsible categories:
1. **Performance** — Horsepower, torque, cylinders, displacement, 0-60, top speed
2. **Efficiency** — City/hwy/combined MPG, CO2, annual fuel cost, EV range, MPGe
3. **Dimensions** — Length, width, height, wheelbase, curb weight, GVWR, cargo volume, seating
4. **Drivetrain** — Drive type, transmission type, fuel type, turbo, supercharger
5. **Safety** — Airbags, ABS, TPMS, stability control
6. **Cost** — MSRP (estimated or scraped), annual fuel cost

### 4. Car Detail Page (`/car/toyota-camry`)

- Car image, name, year range
- All specs in a single-column layout
- "Compare this car" button that opens search to pick a rival
- Popular comparisons section

### 5. Category Page (`/category/sedan`)

- Grid of cars in that category
- Filter by make, year, price range, fuel type
- Sort by HP, MPG, price

## Data Model

### `cars.json` Schema

```json
{
  "cars": [
    {
      "id": "toyota-camry-2025-xse",
      "slug": "toyota-camry-xse",
      "make": "Toyota",
      "model": "Camry",
      "year": 2025,
      "trim": "XSE",
      "category": "sedan",
      "image": "/data/images/toyota-camry-2025.webp",
      
      "performance": {
        "horsepower": 203,
        "torque_lbft": 184,
        "cylinders": 4,
        "displacement_l": 2.5,
        "turbo": false,
        "supercharger": false,
        "zero_to_60_s": null
      },
      
      "efficiency": {
        "city_mpg": 28,
        "highway_mpg": 37,
        "combined_mpg": 32,
        "co2_g_mi": 280,
        "annual_fuel_cost": 950,
        "fuel_type": "regular",
        "ev_range_mi": null,
        "mpge": null
      },
      
      "dimensions": {
        "length_in": null,
        "width_in": null,
        "height_in": null,
        "wheelbase_in": null,
        "curb_weight_lbs": 3340,
        "gvwr_lbs": 4500,
        "cargo_cuft": null,
        "seating": 5,
        "doors": 4
      },
      
      "drivetrain": {
        "drive_type": "FWD",
        "transmission": "Automatic 8-spd",
        "start_stop": true
      },
      
      "safety": {
        "front_airbags": true,
        "side_airbags": true,
        "knee_airbags": true,
        "abs": true,
        "tpms": true,
        "stability_control": true
      },
      
      "vehicle_class": "Midsize Cars"
    }
  ]
}
```

### Data Sources

| Source | Data Provided | Access |
|--------|--------------|--------|
| fueleconomy.gov API | MPG, engine, transmission, CO2, fuel cost, EV range, vehicle class | Free, no key |
| fueleconomy.gov CSV | Full vehicle database (downloadable) | Free |
| NHTSA VPIC API | Make, model, year, HP, drive type, body, safety features, GVWR | Free, no key |
| Wikimedia Commons | Car images (CC-licensed) | Free |

### Missing Data (Not Available from Free APIs)

These will be `null` in the dataset and hidden from the UI when absent:
- MSRP (would require paid API or scraping)
- 0-60 mph / top speed
- Cargo volume
- Exact dimensions (length/width/height/wheelbase)
- User ratings (build these up over time)

## Data Pipeline

A Python script (`scripts/build-data.py`) that:

1. Fetches all makes from NHTSA API
2. For each make, fetches models for years 2020–2026
3. Cross-references with fueleconomy.gov to get MPG/engine data
4. Merges attributes by make+model+year matching
5. Normalizes values (unit conversion, missing value handling)
6. Outputs `public/data/cars.json`
7. (Optional) Downloads images for each model from Wikimedia Commons API — descoped for initial launch; images default to placeholder emoji

Run: `python scripts/build-data.py` — outputs to `public/data/`

## Comparison Page Generation

Two strategies (pick one at build time):

### Strategy A: Dynamic Client-Side (Recommended)

- Build `cars.json` into the bundle
- React Router renders `/compare/:slugA-vs-:slugB` by looking up both cars client-side
- All comparison logic runs in the browser
- Pro: Simple build, fewer static files
- Con: Larger JS bundle with car data

### Strategy B: Pre-Rendered Static Pages

- Generate all pairwise comparison HTML files at build time
- Pro: Instant loads, pure HTML
- Con: ~2M possible pairs → need to limit to popular/top combinations

**Use Strategy A.** 2,000 cars × compact JSON = manageable bundle. All comparison pages rendered client-side from the single `cars.json` payload. No pre-rendering needed — the data is small enough that client-side lookup is near-instant.

## Component Tree

```
App
├── Layout (Nav + Footer)
├── HomePage
│   ├── Hero (search bar, tagline)
│   ├── TrendingGrid (masonry comparison cards)
│   └── CategoryGrid
├── SearchPage
│   ├── SearchInput (autocomplete)
│   └── SearchResults
├── ComparePage
│   ├── CompareHero (car images, names, variants, scores)
│   ├── TldrSection (why X is better than Y)
│   ├── PriceSection
│   ├── RatingSection (horizontal bars, optional)
│   ├── SpecSection (grouped, collapsible)
│   │   └── SpecRow (label, left bar, right bar, winner indicator)
│   ├── RadarChart
│   └── RelatedComparisons
├── CarDetailPage
│   ├── CarHero
│   ├── SpecsList
│   └── CompareButton
└── CategoryPage
    ├── FilterBar
    └── CarGrid
```

## Design Tokens

### Colors

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#0F172A` | Page background (dark theme) |
| Surface | `#1E293B` | Cards, sections |
| Surface Elevated | `#334155` | Hover states, elevated elements |
| Primary | `#3B82F6` | Accent, buttons, links |
| Success | `#22C55E` | Winner indicators, checkmarks |
| Danger | `#EF4444` | Loser indicators (if shown) |
| Text Primary | `#F1F5F9` | Headings, important text |
| Text Secondary | `#94A3B8` | Body text, labels |
| Text Muted | `#64748B` | Secondary labels, hints |
| Bar Left | `#3B82F6` | Left car's comparison bar |
| Bar Right | `#8B5CF6` | Right car's comparison bar |
| Border | `#1E293B` | Dividers, card borders |

### Typography

| Role | Font | Weight | Size |
|------|------|--------|------|
| Display | Inter | 700 | 48px/56px |
| Heading 1 | Inter | 700 | 36px/44px |
| Heading 2 | Inter | 600 | 24px/32px |
| Heading 3 | Inter | 600 | 18px/28px |
| Body | Inter | 400 | 16px/24px |
| Body Small | Inter | 400 | 14px/20px |
| Caption | Inter | 500 | 12px/16px |
| Spec Value | JetBrains Mono | 500 | 14px/20px |

### Spacing

- Page padding: 24px (mobile), 48px (desktop)
- Section gap: 32px
- Card gap: 16px
- Spec row height: 48px
- Bar height: 24px

## Radar Chart

Five-axis radar comparing:
1. Horsepower
2. Combined MPG
3. Weight (inverted — lighter = better)
4. CO2 Emissions (inverted — lower = better)
5. Annual Fuel Cost (inverted — cheaper = better)

Note: Cargo Space omitted because free API data is null for most vehicles. Can be added when a dimension data source is available.

Values normalized 0–100 based on the dataset's min/max for each axis.

## Edge Cases & States

| State | Handling |
|-------|----------|
| Missing data | `null` values hidden from UI; spec row not rendered |
| Equal values | Both bars same width, no winner marker, neutral styling |
| Car not found | 404 page with search suggestion |
| No image available | Placeholder with car silhouette + make/model text |
| Empty search results | "No cars found" with suggestions |
| Mobile viewport | Spec bars become horizontal rows; radar chart smaller; images stack vertically |
| JavaScript disabled | Spec comparison data still visible (pre-rendered for top pages) |
| Slow network | Skeleton loaders for images; car data loaded from inline JSON |

## File Structure

```
Carmpare/
├── public/
│   ├── data/
│   │   ├── cars.json
│   │   └── images/
│   ├── favicon.svg
│   └── 404.html
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Nav.tsx
│   │   │   └── Footer.tsx
│   │   ├── Home/
│   │   │   ├── Hero.tsx
│   │   │   ├── TrendingGrid.tsx
│   │   │   └── CategoryGrid.tsx
│   │   ├── Compare/
│   │   │   ├── CompareHero.tsx
│   │   │   ├── TldrSection.tsx
│   │   │   ├── PriceSection.tsx
│   │   │   ├── RatingSection.tsx
│   │   │   ├── SpecSection.tsx
│   │   │   ├── SpecRow.tsx
│   │   │   └── RadarChart.tsx
│   │   ├── Car/
│   │   │   ├── CarHero.tsx
│   │   │   └── SpecsList.tsx
│   │   ├── Search/
│   │   │   ├── SearchInput.tsx
│   │   │   └── SearchResults.tsx
│   │   └── ui/
│   │       ├── Bar.tsx
│   │       ├── Card.tsx
│   │       ├── Skeleton.tsx
│   │       └── Badge.tsx
│   ├── data/
│   │   ├── cars.ts          # Type definitions + loader
│   │   └── comparison.ts    # Comparison logic (winner detection, scoring)
│   ├── hooks/
│   │   ├── useCarData.ts
│   │   ├── useComparison.ts
│   │   └── useSearch.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ComparePage.tsx
│   │   ├── CarDetailPage.tsx
│   │   ├── SearchPage.tsx
│   │   ├── CategoryPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── types/
│   │   └── car.ts
│   ├── utils/
│   │   ├── comparison.ts
│   │   └── slug.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── scripts/
│   ├── build-data.py
│   ├── fetch-nhtsa.py
│   ├── fetch-fuel-economy.py
│   └── fetch-images.py
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .github/
│   └── workflows/
│       └── deploy.yml
└── index.html
```

## Acceptance Criteria

- [ ] Homepage renders masonry grid of trending comparisons
- [ ] Search autocomplete finds cars by make/model
- [ ] Comparison page shows side-by-side specs with proportional bars
- [ ] Winner indicators (green ✓) appear on better values
- [ ] Specs grouped by category, collapsible
- [ ] Radar chart renders for any car pair
- [ ] TLDR section shows top 3 advantages for each car
- [ ] Mobile-responsive (bars adapt, images stack)
- [ ] Static export builds successfully
- [ ] GitHub Pages deploy via GitHub Actions
- [ ] Data pipeline outputs valid `cars.json` with 1000+ cars
