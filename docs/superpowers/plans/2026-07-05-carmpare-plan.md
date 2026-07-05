# Carmpare Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a versus.com-style car comparison website as a static React SPA, deployed to GitHub Pages.

**Architecture:** React 19 + Vite SPA with HashRouter. Car data lives in a static `cars.json` built by a Python data pipeline that merges NHTSA VPIC and fueleconomy.gov APIs. All comparison logic runs client-side. Dark theme matching versus.com's aesthetic.

**Tech Stack:** React 19, Vite 6, TypeScript 5, Tailwind CSS v4, React Router v7 (HashRouter), Recharts, Lucide React, Python 3 (data pipeline)

## Global Constraints

- Static export only — no server runtime, no API routes
- HashRouter for GitHub Pages compatibility (no server-side redirect support)
- Tailwind CSS v4 with `@tailwindcss/vite` plugin
- Dark theme: background `#0F172A`, surface `#1E293B`, text `#F1F5F9`
- Inter font for body, JetBrains Mono for spec values
- Missing/null data hidden from UI; don't render rows with no values
- Mobile responsive: stacks vertically, bars adapt, radar chart scales down

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `tailwind.config.ts` (if needed), `postcss.config.js` (if needed), `public/favicon.svg`, `.gitignore`

**Interfaces:**
- Produces: Runnable Vite dev server at `http://localhost:5173`, Tailwind v4 working, React Router shell with placeholder routes

- [ ] **Step 1: Scaffold Vite + React + TypeScript project**

```bash
cd /Users/Shared/Developer/Projects/Carmpare
npm create vite@latest . -- --template react-ts
```

- [ ] **Step 2: Install all dependencies**

```bash
npm install react-router-dom lucide-react recharts
npm install -D tailwindcss @tailwindcss/vite
```

- [ ] **Step 3: Update vite.config.ts for Tailwind v4 and hash router base**

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  build: {
    outDir: 'dist',
  },
})
```

- [ ] **Step 4: Update index.html with Inter and JetBrains Mono fonts, dark background**

```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Carmpare — Compare cars side by side. Find the best car with detailed specs, charts, and comparisons." />
    <title>Carmpare | Compare Cars</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet" />
    <style>
      html, body { background: #0F172A; color: #F1F5F9; margin: 0; padding: 0; }
      body { font-family: 'Inter', sans-serif; }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 5: Set up Tailwind v4 CSS with design tokens**

```css
/* src/index.css */
@import "tailwindcss";

@theme {
  --color-bg: #0F172A;
  --color-surface: #1E293B;
  --color-surface-elevated: #334155;
  --color-primary: #3B82F6;
  --color-success: #22C55E;
  --color-danger: #EF4444;
  --color-text-primary: #F1F5F9;
  --color-text-secondary: #94A3B8;
  --color-text-muted: #64748B;
  --color-bar-left: #3B82F6;
  --color-bar-right: #8B5CF6;
  --color-border: #1E293B;
  --font-sans: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

body {
  @apply bg-bg text-text-primary font-sans antialiased;
}
```

- [ ] **Step 6: Set up React Router shell in App.tsx with HashRouter**

```tsx
// src/App.tsx
import { HashRouter, Routes, Route } from 'react-router-dom'

function HomePage() {
  return <div className="p-8"><h1 className="text-4xl font-bold">Carmpare</h1><p className="text-text-secondary mt-4">Compare cars. Find your match.</p></div>
}

function NotFoundPage() {
  return <div className="p-8 text-center"><h1 className="text-3xl font-bold">404</h1><p className="text-text-secondary mt-2">Page not found</p></div>
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </HashRouter>
  )
}
```

```tsx
// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 7: Create favicon.svg**

```svg
<!-- public/favicon.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#0F172A"/>
  <text x="16" y="23" text-anchor="middle" font-size="20" font-family="sans-serif" font-weight="700" fill="#3B82F6">C</text>
</svg>
```

- [ ] **Step 8: Verify dev server starts and renders**

```bash
npm run dev
```

Expected: Vite starts, `http://localhost:5173` shows "Carmpare" heading with subtitle.

- [ ] **Step 9: Initialize git and commit**

```bash
git init
git branch -M main
git add -A
git commit -m "feat: scaffold Vite + React + Tailwind v4 + React Router project"
```

---

### Task 2: Car Type Definitions and Sample Data

**Files:**
- Create: `src/types/car.ts`
- Create: `public/data/cars.json`

**Interfaces:**
- Produces: `Car` type, `CarData` type, `SpecGroup` type, sample `cars.json` with 2 cars

- [ ] **Step 1: Write TypeScript types**

```typescript
// src/types/car.ts

export interface CarPerformance {
  horsepower: number | null
  torque_lbft: number | null
  cylinders: number | null
  displacement_l: number | null
  turbo: boolean
  supercharger: boolean
  zero_to_60_s: number | null
}

export interface CarEfficiency {
  city_mpg: number | null
  highway_mpg: number | null
  combined_mpg: number | null
  co2_g_mi: number | null
  annual_fuel_cost: number | null
  fuel_type: string | null
  ev_range_mi: number | null
  mpge: number | null
}

export interface CarDimensions {
  length_in: number | null
  width_in: number | null
  height_in: number | null
  wheelbase_in: number | null
  curb_weight_lbs: number | null
  gvwr_lbs: number | null
  cargo_cuft: number | null
  seating: number | null
  doors: number | null
}

export interface CarDrivetrain {
  drive_type: string | null
  transmission: string | null
  start_stop: boolean
}

export interface CarSafety {
  front_airbags: boolean
  side_airbags: boolean
  knee_airbags: boolean
  abs: boolean
  tpms: boolean
  stability_control: boolean
}

export interface Car {
  id: string
  slug: string
  make: string
  model: string
  year: number
  trim: string
  category: string
  image: string
  performance: CarPerformance
  efficiency: CarEfficiency
  dimensions: CarDimensions
  drivetrain: CarDrivetrain
  safety: CarSafety
  vehicle_class: string
}

export interface CarDatabase {
  cars: Car[]
}

export interface SpecField {
  label: string
  key: string
  unit: string
  invert: boolean
}

export interface SpecGroup {
  title: string
  icon: string
  fields: SpecField[]
}
```

- [ ] **Step 2: Write sample cars.json with two cars**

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
    },
    {
      "id": "honda-accord-2025-touring",
      "slug": "honda-accord-touring",
      "make": "Honda",
      "model": "Accord",
      "year": 2025,
      "trim": "Touring",
      "category": "sedan",
      "image": "/data/images/honda-accord-2025.webp",
      "performance": {
        "horsepower": 192,
        "torque_lbft": 192,
        "cylinders": 4,
        "displacement_l": 1.5,
        "turbo": true,
        "supercharger": false,
        "zero_to_60_s": null
      },
      "efficiency": {
        "city_mpg": 29,
        "highway_mpg": 38,
        "combined_mpg": 33,
        "co2_g_mi": 270,
        "annual_fuel_cost": 900,
        "fuel_type": "regular",
        "ev_range_mi": null,
        "mpge": null
      },
      "dimensions": {
        "length_in": null,
        "width_in": null,
        "height_in": null,
        "wheelbase_in": null,
        "curb_weight_lbs": 3235,
        "gvwr_lbs": 4400,
        "cargo_cuft": null,
        "seating": 5,
        "doors": 4
      },
      "drivetrain": {
        "drive_type": "FWD",
        "transmission": "CVT",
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

- [ ] **Step 3: Commit**

```bash
git add src/types/car.ts public/data/cars.json
git commit -m "feat: add Car type definitions and sample data"
```

---

### Task 3: Data Loader and Car Lookup Hook

**Files:**
- Create: `src/data/cars.ts`
- Create: `src/hooks/useCarData.ts`

**Interfaces:**
- Consumes: `Car`, `CarDatabase` from `src/types/car.ts`
- Produces: `loadCars(): Promise<Car[]>`, `useCarData(): { cars: Car[], loading: boolean, error: string | null }`, `getCarBySlug(slug: string, cars: Car[]): Car | undefined`, `searchCars(query: string, cars: Car[]): Car[]`, `getCarsByCategory(category: string, cars: Car[]): Car[]`

- [ ] **Step 1: Write data loader module**

```typescript
// src/data/cars.ts
import type { Car, CarDatabase } from '../types/car'

let cachedCars: Car[] | null = null

export async function loadCars(): Promise<Car[]> {
  if (cachedCars) return cachedCars
  const response = await fetch('./data/cars.json')
  const data: CarDatabase = await response.json()
  cachedCars = data.cars
  return cachedCars
}

export function getCarBySlug(slug: string, cars: Car[]): Car | undefined {
  return cars.find((c) => c.slug === slug)
}

export function getCarById(id: string, cars: Car[]): Car | undefined {
  return cars.find((c) => c.id === id)
}

export function searchCars(query: string, cars: Car[]): Car[] {
  const q = query.toLowerCase()
  return cars.filter(
    (c) =>
      c.make.toLowerCase().includes(q) ||
      c.model.toLowerCase().includes(q) ||
      `${c.make} ${c.model}`.toLowerCase().includes(q)
  )
}

export function getCarsByCategory(category: string, cars: Car[]): Car[] {
  return cars.filter((c) => c.category === category)
}

export function getUniqueMakes(cars: Car[]): string[] {
  return [...new Set(cars.map((c) => c.make))].sort()
}

export function getUniqueCategories(cars: Car[]): string[] {
  return [...new Set(cars.map((c) => c.category))].sort()
}
```

- [ ] **Step 2: Write useCarData hook**

```typescript
// src/hooks/useCarData.ts
import { useState, useEffect } from 'react'
import type { Car } from '../types/car'
import { loadCars } from '../data/cars'

export function useCarData() {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadCars()
      .then(setCars)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return { cars, loading, error }
}
```

- [ ] **Step 3: Verify data loading by updating App.tsx temporarily**

```bash
# Add a console.log in HomePage to verify:
# const { cars, loading } = useCarData()
# console.log('Cars loaded:', cars.length)
```

- [ ] **Step 4: Commit**

```bash
git add src/data/cars.ts src/hooks/useCarData.ts
git commit -m "feat: add car data loader and useCarData hook"
```

---

### Task 4: Comparison Logic

**Files:**
- Create: `src/utils/comparison.ts`
- Create: `src/data/comparison.ts`

**Interfaces:**
- Consumes: `Car`, `SpecGroup`, `SpecField` from `src/types/car.ts`
- Produces: `compareNumeric(a: number | null, b: number | null, invert: boolean): 'a' | 'b' | 'draw' | null`, `getSpecValue(car: Car, key: string): number | null`, `getBarWidth(value: number | null, max: number): number`, `generateTldr(carA: Car, carB: Car): TldrResult`, `SPEC_GROUPS: SpecGroup[]`

- [ ] **Step 1: Write comparison utility functions**

```typescript
// src/utils/comparison.ts
import type { Car } from '../types/car'

export type Winner = 'a' | 'b' | 'draw' | null

export function compareNumeric(
  a: number | null,
  b: number | null,
  invert: boolean = false
): Winner {
  if (a === null || b === null) return null
  if (a === b) return 'draw'
  const aWins = invert ? a < b : a > b
  return aWins ? 'a' : 'b'
}

export function getSpecValue(car: Car, key: string): number | null {
  const parts = key.split('.')
  let value: unknown = car
  for (const part of parts) {
    if (value && typeof value === 'object') {
      value = (value as Record<string, unknown>)[part]
    } else {
      return null
    }
  }
  if (typeof value === 'boolean') return null
  return typeof value === 'number' ? value : null
}

export function getBooleanValue(car: Car, key: string): boolean | null {
  const parts = key.split('.')
  let value: unknown = car
  for (const part of parts) {
    if (value && typeof value === 'object') {
      value = (value as Record<string, unknown>)[part]
    } else {
      return null
    }
  }
  return typeof value === 'boolean' ? value : null
}

export function getBarWidth(value: number | null, max: number): number {
  if (value === null || max === 0) return 0
  return Math.round((value / max) * 100)
}

export interface TldrItem {
  text: string
  forCar: 'a' | 'b'
}

export interface TldrResult {
  carAName: string
  carBName: string
  advantagesA: TldrItem[]
  advantagesB: TldrItem[]
  scoreA: number
  scoreB: number
}
```

- [ ] **Step 2: Write spec groups definition and TLDR generator**

```typescript
// src/data/comparison.ts
import type { Car, SpecGroup } from '../types/car'
import { compareNumeric, getSpecValue, getBooleanValue, type TldrResult } from '../utils/comparison'

export const SPEC_GROUPS: SpecGroup[] = [
  {
    title: 'Performance',
    icon: '⚡',
    fields: [
      { label: 'Horsepower', key: 'performance.horsepower', unit: 'hp', invert: false },
      { label: 'Torque', key: 'performance.torque_lbft', unit: 'lb-ft', invert: false },
      { label: '0-60 mph', key: 'performance.zero_to_60_s', unit: 's', invert: true },
      { label: 'Cylinders', key: 'performance.cylinders', unit: '', invert: false },
      { label: 'Displacement', key: 'performance.displacement_l', unit: 'L', invert: false },
      { label: 'Turbo', key: 'performance.turbo', unit: '', invert: false },
      { label: 'Supercharger', key: 'performance.supercharger', unit: '', invert: false },
    ],
  },
  {
    title: 'Efficiency',
    icon: '⛽',
    fields: [
      { label: 'City MPG', key: 'efficiency.city_mpg', unit: 'mpg', invert: false },
      { label: 'Highway MPG', key: 'efficiency.highway_mpg', unit: 'mpg', invert: false },
      { label: 'Combined MPG', key: 'efficiency.combined_mpg', unit: 'mpg', invert: false },
      { label: 'CO₂ Emissions', key: 'efficiency.co2_g_mi', unit: 'g/mi', invert: true },
      { label: 'Annual Fuel Cost', key: 'efficiency.annual_fuel_cost', unit: '$', invert: true },
      { label: 'EV Range', key: 'efficiency.ev_range_mi', unit: 'mi', invert: false },
      { label: 'MPGe', key: 'efficiency.mpge', unit: 'MPGe', invert: false },
      { label: 'Fuel Type', key: 'efficiency.fuel_type', unit: '', invert: false },
    ],
  },
  {
    title: 'Dimensions',
    icon: '📐',
    fields: [
      { label: 'Length', key: 'dimensions.length_in', unit: 'in', invert: false },
      { label: 'Width', key: 'dimensions.width_in', unit: 'in', invert: false },
      { label: 'Height', key: 'dimensions.height_in', unit: 'in', invert: false },
      { label: 'Wheelbase', key: 'dimensions.wheelbase_in', unit: 'in', invert: false },
      { label: 'Curb Weight', key: 'dimensions.curb_weight_lbs', unit: 'lbs', invert: true },
      { label: 'GVWR', key: 'dimensions.gvwr_lbs', unit: 'lbs', invert: false },
      { label: 'Cargo Volume', key: 'dimensions.cargo_cuft', unit: 'cu ft', invert: false },
      { label: 'Seating', key: 'dimensions.seating', unit: '', invert: false },
      { label: 'Doors', key: 'dimensions.doors', unit: '', invert: false },
    ],
  },
  {
    title: 'Drivetrain',
    icon: '🔧',
    fields: [
      { label: 'Drive Type', key: 'drivetrain.drive_type', unit: '', invert: false },
      { label: 'Transmission', key: 'drivetrain.transmission', unit: '', invert: false },
    ],
  },
  {
    title: 'Safety',
    icon: '🛡️',
    fields: [
      { label: 'Front Airbags', key: 'safety.front_airbags', unit: '', invert: false },
      { label: 'Side Airbags', key: 'safety.side_airbags', unit: '', invert: false },
      { label: 'Knee Airbags', key: 'safety.knee_airbags', unit: '', invert: false },
      { label: 'ABS', key: 'safety.abs', unit: '', invert: false },
      { label: 'Stability Control', key: 'safety.stability_control', unit: '', invert: false },
    ],
  },
]

export function generateTldr(carA: Car, carB: Car): TldrResult {
  const advantagesA: TldrResult['advantagesA'] = []
  const advantagesB: TldrResult['advantagesB'] = []
  let scoreA = 0
  let scoreB = 0

  for (const group of SPEC_GROUPS) {
    for (const field of group.fields) {
      if (field.key.includes('fuel_type') || field.key.includes('drive_type') || 
          field.key.includes('transmission')) continue
      
      // Skip boolean fields — handled above
      if (field.key.startsWith('safety.') || field.key === 'performance.turbo' || 
          field.key === 'performance.supercharger') continue

      const valA = getSpecValue(carA, field.key)
      const valB = getSpecValue(carB, field.key)
      const winner = compareNumeric(valA, valB, field.invert)

      if (winner === 'a') {
        scoreA++
        if (valA !== null && valB !== null && field.unit) {
          advantagesA.push({
            text: `Better ${field.label.toLowerCase()} (${valA} vs ${valB} ${field.unit})`,
            forCar: 'a',
          })
        } else {
          advantagesA.push({ text: `Better ${field.label.toLowerCase()}`, forCar: 'a' })
        }
      } else if (winner === 'b') {
        scoreB++
        if (valA !== null && valB !== null && field.unit) {
          advantagesB.push({
            text: `Better ${field.label.toLowerCase()} (${valB} vs ${valA} ${field.unit})`,
            forCar: 'b',
          })
        } else {
          advantagesB.push({ text: `Better ${field.label.toLowerCase()}`, forCar: 'b' })
        }
      }
    }
  }

  const total = scoreA + scoreB || 1

  return {
    carAName: `${carA.make} ${carA.model}`,
    carBName: `${carB.make} ${carB.model}`,
    advantagesA: advantagesA.slice(0, 4),
    advantagesB: advantagesB.slice(0, 4),
    scoreA,
    scoreB,
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/utils/comparison.ts src/data/comparison.ts
git commit -m "feat: add comparison logic, spec groups, and TLDR generator"
```

---

### Task 5: Layout — Nav and Footer

**Files:**
- Create: `src/components/Layout/Nav.tsx`
- Create: `src/components/Layout/Footer.tsx`
- Create: `src/components/Layout/Layout.tsx`

**Interfaces:**
- Produces: `<Nav />` with logo, search link, categories; `<Footer />` with links and attribution; `<Layout />` wrapping children with nav and footer

- [ ] **Step 1: Write Nav component**

```tsx
// src/components/Layout/Nav.tsx
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-bg/80 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-primary tracking-tight">
          Carmpare
        </Link>
        <div className="flex items-center gap-6">
          <Link
            to="/search"
            className="text-text-secondary hover:text-text-primary transition-colors flex items-center gap-2 text-sm"
          >
            <Search size={16} />
            <span className="hidden sm:inline">Search</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}
```

- [ ] **Step 2: Write Footer component**

```tsx
// src/components/Layout/Footer.tsx
import { Link } from 'react-router-dom'

const CATEGORIES = ['sedan', 'suv', 'truck', 'electric', 'hybrid', 'sports']

export default function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-3">Categories</h4>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/category/${cat}`}
                    className="text-sm text-text-muted hover:text-text-secondary capitalize transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-3">About</h4>
            <ul className="space-y-2">
              <li><span className="text-sm text-text-muted">Carmpare</span></li>
              <li><span className="text-sm text-text-muted">Car comparison tool</span></li>
            </ul>
          </div>
          <div className="col-span-2">
            <h4 className="text-sm font-semibold text-text-primary mb-3">Data Sources</h4>
            <p className="text-sm text-text-muted">
              Vehicle data from fueleconomy.gov (EPA) and NHTSA VPIC API.
              Images from Wikimedia Commons.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-text-muted">
          © {new Date().getFullYear()} Carmpare. Not affiliated with any car manufacturer.
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Write Layout wrapper**

```tsx
// src/components/Layout/Layout.tsx
import type { ReactNode } from 'react'
import Nav from './Nav'
import Footer from './Footer'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
```

- [ ] **Step 4: Update App.tsx to use Layout**

```tsx
// src/App.tsx — replace the component with:
import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'

function HomePage() {
  return <div className="max-w-7xl mx-auto px-6 py-12"><h1 className="text-5xl font-bold">Carmpare</h1><p className="text-text-secondary mt-4 text-lg">Compare cars. Find your match.</p></div>
}

function NotFoundPage() {
  return <div className="max-w-7xl mx-auto px-6 py-20 text-center"><h1 className="text-6xl font-bold text-text-muted">404</h1><p className="text-text-secondary mt-4 text-lg">Page not found</p></div>
}

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
```

- [ ] **Step 5: Verify nav and footer render**

```bash
npm run dev
```

Expected: Sticky nav with "Carmpare" logo and search link. Footer with categories, about, data attribution.

- [ ] **Step 6: Commit**

```bash
git add src/components/Layout/ src/App.tsx
git commit -m "feat: add Layout with Nav and Footer components"
```

---

### Task 6: Homepage — Hero and Category Grid

**Files:**
- Create: `src/components/Home/Hero.tsx`
- Create: `src/components/Home/CategoryGrid.tsx`
- Modify: `src/pages/HomePage.tsx` (extract from App.tsx)

**Interfaces:**
- Consumes: `useCarData()` from `src/hooks/useCarData.ts`
- Produces: `<Hero />`, `<CategoryGrid />`, `<HomePage />`

- [ ] **Step 1: Write Hero component**

```tsx
// src/components/Home/Hero.tsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'

const POPULAR_CATEGORIES = ['Sedan', 'SUV', 'Truck', 'Electric', 'Hybrid', 'Sports']

export default function Hero() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
        Compare Cars.
        <br />
        <span className="text-primary">Find Your Match.</span>
      </h1>
      <p className="mt-4 text-text-secondary text-lg">
        Side-by-side specs, charts, and comparisons for thousands of cars.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 relative max-w-xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a car..."
            className="w-full pl-12 pr-4 py-4 bg-surface border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-lg"
          />
        </div>
      </form>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {POPULAR_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => navigate(`/category/${cat.toLowerCase()}`)}
            className="px-4 py-2 rounded-full bg-surface border border-border text-sm text-text-secondary hover:text-text-primary hover:border-primary transition-colors"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Write CategoryGrid component**

```tsx
// src/components/Home/CategoryGrid.tsx
import { useNavigate } from 'react-router-dom'

const CATEGORIES = [
  { name: 'Sedan', icon: '🚗', description: 'Compact to full-size sedans' },
  { name: 'SUV', icon: '🚙', description: 'Sport utility vehicles' },
  { name: 'Truck', icon: '🛻', description: 'Pickup trucks' },
  { name: 'Electric', icon: '⚡', description: 'EV and plug-in hybrids' },
  { name: 'Hybrid', icon: '🌿', description: 'Hybrid vehicles' },
  { name: 'Sports', icon: '🏎️', description: 'Sports cars and coupes' },
]

export default function CategoryGrid() {
  const navigate = useNavigate()

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.name}
            onClick={() => navigate(`/category/${cat.name.toLowerCase()}`)}
            className="p-6 rounded-xl bg-surface border border-border hover:border-primary hover:bg-surface-elevated transition-all text-left group"
          >
            <span className="text-3xl">{cat.icon}</span>
            <h3 className="mt-3 font-semibold text-text-primary group-hover:text-primary transition-colors">
              {cat.name}
            </h3>
            <p className="mt-1 text-xs text-text-muted">{cat.description}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Write HomePage**

```tsx
// src/pages/HomePage.tsx
import Hero from '../components/Home/Hero'
import CategoryGrid from '../components/Home/CategoryGrid'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
    </>
  )
}
```

- [ ] **Step 4: Update App.tsx to import HomePage**

```tsx
// In App.tsx, replace the inline HomePage with:
import HomePage from './pages/HomePage'
```

- [ ] **Step 5: Commit**

```bash
git add src/components/Home/ src/pages/HomePage.tsx src/App.tsx
git commit -m "feat: add Homepage with Hero search and CategoryGrid"
```

---

### Task 7: Search Page with Autocomplete

**Files:**
- Create: `src/components/Search/SearchInput.tsx`
- Create: `src/components/Search/SearchResults.tsx`
- Create: `src/pages/SearchPage.tsx`
- Create: `src/hooks/useSearch.ts`
- Modify: `src/App.tsx` (add /search route)

**Interfaces:**
- Consumes: `useCarData()`, `searchCars()` from `src/data/cars.ts`
- Produces: `<SearchInput />`, `<SearchResults />`, `<SearchPage />`

- [ ] **Step 1: Write useSearch hook**

```typescript
// src/hooks/useSearch.ts
import { useState, useMemo } from 'react'
import type { Car } from '../types/car'
import { searchCars } from '../data/cars'

export function useSearch(cars: Car[]) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    if (query.length < 2) return []
    return searchCars(query, cars).slice(0, 20)
  }, [query, cars])

  return { query, setQuery, results }
}
```

- [ ] **Step 2: Write SearchInput component**

```tsx
// src/components/Search/SearchInput.tsx
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import type { Car } from '../../types/car'

interface SearchInputProps {
  query: string
  setQuery: (q: string) => void
  results: Car[]
}

export default function SearchInput({ query, setQuery, results }: SearchInputProps) {
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <div className="relative w-full max-w-xl">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cars by make or model..."
            className="w-full pl-12 pr-10 py-4 bg-surface border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary text-lg"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </form>

      {results.length > 0 && query.length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl overflow-hidden z-50 shadow-lg">
          {results.map((car) => (
            <button
              key={car.id}
              onClick={() => navigate(`/car/${car.slug}`)}
              className="w-full px-4 py-3 text-left hover:bg-surface-elevated transition-colors flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-surface-elevated flex items-center justify-center overflow-hidden flex-shrink-0">
                {car.image ? (
                  <img src={car.image} alt="" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-text-muted text-lg">🚗</span>
                )}
              </div>
              <div>
                <div className="font-medium text-text-primary">
                  {car.make} {car.model}
                </div>
                <div className="text-sm text-text-muted">
                  {car.year} · {car.trim} · {car.performance.horsepower} hp
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 3: Write SearchResults component**

```tsx
// src/components/Search/SearchResults.tsx
import { Link } from 'react-router-dom'
import type { Car } from '../../types/car'

interface SearchResultsProps {
  results: Car[]
  query: string
}

export default function SearchResults({ results, query }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-text-muted text-lg">No cars found for "{query}"</p>
        <p className="text-text-muted mt-2">Try a different make or model name.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {results.map((car) => (
        <Link
          key={car.id}
          to={`/car/${car.slug}`}
          className="p-4 rounded-xl bg-surface border border-border hover:border-primary transition-colors flex gap-4 items-start"
        >
          <div className="w-16 h-16 rounded-lg bg-surface-elevated flex items-center justify-center flex-shrink-0 overflow-hidden">
            {car.image ? (
              <img src={car.image} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl">🚗</span>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">
              {car.make} {car.model}
            </h3>
            <p className="text-sm text-text-muted">
              {car.year} · {car.trim}
            </p>
            <div className="flex gap-3 mt-2 text-xs text-text-secondary">
              {car.performance.horsepower && <span>{car.performance.horsepower} hp</span>}
              {car.efficiency.combined_mpg && <span>{car.efficiency.combined_mpg} mpg</span>}
              <span className="capitalize">{car.category}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Write SearchPage**

```tsx
// src/pages/SearchPage.tsx
import { useSearchParams } from 'react-router-dom'
import { useEffect } from 'react'
import { useCarData } from '../hooks/useCarData'
import { useSearch } from '../hooks/useSearch'
import SearchInput from '../components/Search/SearchInput'
import SearchResults from '../components/Search/SearchResults'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const { cars, loading } = useCarData()
  const { query, setQuery, results } = useSearch(cars)

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) setQuery(q)
  }, [searchParams, setQuery])

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="flex justify-center mb-8">
        <SearchInput query={query} setQuery={setQuery} results={results} />
      </div>
      {loading ? (
        <div className="text-center py-16 text-text-muted">Loading...</div>
      ) : query.length >= 2 ? (
        <SearchResults results={results} query={query} />
      ) : (
        <div className="text-center py-16 text-text-muted">
          Start typing to search for cars
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 5: Add search route to App.tsx**

```tsx
// In App.tsx, add import and route:
import SearchPage from './pages/SearchPage'
// Add inside <Routes>:
<Route path="/search" element={<SearchPage />} />
```

- [ ] **Step 6: Commit**

```bash
git add src/components/Search/ src/pages/SearchPage.tsx src/hooks/useSearch.ts src/App.tsx
git commit -m "feat: add search page with autocomplete and results"
```

---

### Task 8: Car Detail Page

**Files:**
- Create: `src/components/Car/CarHero.tsx`
- Create: `src/components/Car/SpecsList.tsx`
- Create: `src/pages/CarDetailPage.tsx`
- Modify: `src/App.tsx` (add /car/:slug route)

**Interfaces:**
- Consumes: `Car` type, `useCarData()`, `getCarBySlug()`, `SPEC_GROUPS`
- Produces: `<CarHero />`, `<SpecsList />`, `<CarDetailPage />`

- [ ] **Step 1: Write CarHero component**

```tsx
// src/components/Car/CarHero.tsx
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Car } from '../../types/car'

export default function CarHero({ car }: { car: Car }) {
  return (
    <div className="flex flex-col md:flex-row gap-8 items-center">
      <div className="w-64 h-48 rounded-2xl bg-surface border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
        {car.image ? (
          <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
        ) : (
          <div className="text-center text-text-muted">
            <span className="text-6xl">🚗</span>
            <p className="mt-2 text-sm">Image not available</p>
          </div>
        )}
      </div>
      <div className="text-center md:text-left">
        <p className="text-text-muted text-sm uppercase tracking-wider">{car.make}</p>
        <h1 className="text-3xl md:text-4xl font-bold mt-1">{car.model}</h1>
        <p className="text-text-secondary mt-2">
          {car.year} · {car.trim} · {car.vehicle_class}
        </p>
        <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
          {car.performance.horsepower && (
            <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary">
              {car.performance.horsepower} hp
            </span>
          )}
          {car.efficiency.combined_mpg && (
            <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary">
              {car.efficiency.combined_mpg} mpg
            </span>
          )}
          {car.drivetrain.drive_type && (
            <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary">
              {car.drivetrain.drive_type}
            </span>
          )}
          <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary capitalize">
            {car.category}
          </span>
        </div>
        <Link
          to={`/search?q=${encodeURIComponent(car.model)}`}
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
        >
          Compare this car
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Write SpecsList component**

```tsx
// src/components/Car/SpecsList.tsx
import type { Car } from '../../types/car'
import { SPEC_GROUPS } from '../../data/comparison'
import { getSpecValue, getBooleanValue } from '../../utils/comparison'

function formatValue(value: number | string | boolean | null, unit: string): string {
  if (value === null || value === undefined) return '—'
  if (typeof value === 'boolean') return value ? '✔' : '✖'
  if (unit) return `${value} ${unit}`
  return String(value)
}

export default function SpecsList({ car }: { car: Car }) {
  return (
    <div className="space-y-6">
      {SPEC_GROUPS.map((group) => {
        const hasAnyValue = group.fields.some((field) => {
          const isBool = field.key.startsWith('safety.') || field.key === 'performance.turbo' || field.key === 'performance.supercharger'
          if (isBool) return true
          if (field.key.includes('fuel_type') || field.key.includes('drive_type') || field.key.includes('transmission')) {
            const parts = field.key.split('.')
            let v: unknown = car
            for (const p of parts) v = (v as Record<string, unknown>)?.[p]
            return typeof v === 'string' && v.length > 0
          }
          return getSpecValue(car, field.key) !== null
        })

        if (!hasAnyValue) return null

        return (
          <div key={group.title} className="rounded-xl bg-surface border border-border overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-center gap-2">
              <span>{group.icon}</span>
              <h3 className="font-semibold">{group.title}</h3>
            </div>
            <div className="divide-y divide-border">
              {group.fields.map((field) => {
                let value: number | string | boolean | null = null
                if (field.key.startsWith('safety.') || field.key === 'performance.turbo' || field.key === 'performance.supercharger') {
                  value = getBooleanValue(car, field.key)
                } else if (field.key.includes('fuel_type') || field.key.includes('drive_type') || field.key.includes('transmission')) {
                  const parts = field.key.split('.')
                  let v: unknown = car
                  for (const p of parts) v = (v as Record<string, unknown>)?.[p]
                  value = typeof v === 'string' ? v : null
                } else {
                  value = getSpecValue(car, field.key)
                }

                if (value === null || value === undefined) return null

                return (
                  <div key={field.label} className="px-6 py-3 flex justify-between items-center">
                    <span className="text-text-secondary text-sm">{field.label}</span>
                    <span className="font-mono text-sm text-text-primary">
                      {formatValue(value, field.unit)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
```

- [ ] **Step 3: Write CarDetailPage**

```tsx
// src/pages/CarDetailPage.tsx
import { useParams, Link } from 'react-router-dom'
import { useCarData } from '../hooks/useCarData'
import { getCarBySlug } from '../data/cars'
import CarHero from '../components/Car/CarHero'
import SpecsList from '../components/Car/SpecsList'

export default function CarDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { cars, loading } = useCarData()
  const car = slug ? getCarBySlug(slug, cars) : undefined

  if (loading) {
    return <div className="max-w-5xl mx-auto px-6 py-20 text-center text-text-muted">Loading...</div>
  }

  if (!car) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-bold text-text-muted">Car Not Found</h1>
        <p className="mt-4 text-text-secondary">The car you're looking for doesn't exist in our database.</p>
        <Link to="/search" className="mt-6 inline-block px-6 py-3 bg-primary text-white rounded-xl">
          Search Cars
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <CarHero car={car} />
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Specifications</h2>
        <SpecsList car={car} />
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Add route to App.tsx**

```tsx
import CarDetailPage from './pages/CarDetailPage'
// Inside <Routes>:
<Route path="/car/:slug" element={<CarDetailPage />} />
```

- [ ] **Step 5: Commit**

```bash
git add src/components/Car/ src/pages/CarDetailPage.tsx src/App.tsx
git commit -m "feat: add car detail page with specs list"
```

---

### Task 9: Comparison Page — CompareHero and Score Cards

**Files:**
- Create: `src/components/Compare/CompareHero.tsx`
- Create: `src/hooks/useComparison.ts`
- Create: `src/pages/ComparePage.tsx`
- Modify: `src/App.tsx` (add /compare/:slugs route)

**Interfaces:**
- Consumes: `Car` type, `useCarData()`, `generateTldr()`
- Produces: `<CompareHero />`, `useComparison(slugA, slugB)`, `<ComparePage />`

- [ ] **Step 1: Write useComparison hook**

```typescript
// src/hooks/useComparison.ts
import { useMemo } from 'react'
import type { Car } from '../types/car'
import { getCarBySlug } from '../data/cars'
import { generateTldr } from '../data/comparison'

export function useComparison(slugA: string, slugB: string, cars: Car[]) {
  return useMemo(() => {
    const carA = getCarBySlug(slugA, cars)
    const carB = getCarBySlug(slugB, cars)

    if (!carA || !carB) return { carA: null, carB: null, tldr: null }

    const tldr = generateTldr(carA, carB)
    return { carA, carB, tldr }
  }, [slugA, slugB, cars])
}
```

- [ ] **Step 2: Write CompareHero component**

```tsx
// src/components/Compare/CompareHero.tsx
import type { Car } from '../../types/car'
import type { TldrResult } from '../../utils/comparison'

interface CompareHeroProps {
  carA: Car
  carB: Car
  tldr: TldrResult
}

export default function CompareHero({ carA, carB, tldr }: CompareHeroProps) {
  const totalSpecs = tldr.scoreA + tldr.scoreB || 1

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-4 md:gap-12">
        {/* Car A */}
        <div className="flex-1 max-w-xs">
          <div className="w-32 h-24 md:w-48 md:h-36 mx-auto rounded-2xl bg-surface border border-border flex items-center justify-center overflow-hidden">
            {carA.image ? (
              <img src={carA.image} alt={`${carA.make} ${carA.model}`} className="w-full h-full object-cover" />
            ) : (
              <span className="text-5xl">🚗</span>
            )}
          </div>
          <h2 className="mt-3 text-lg font-bold">{carA.make} {carA.model}</h2>
          <p className="text-sm text-text-muted">{carA.year} · {carA.trim} · {carA.performance.displacement_l}L</p>
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border">
            <span className="text-xl">🏆</span>
            <span className="font-semibold">{tldr.scoreA}/{totalSpecs} specs won</span>
          </div>
        </div>

        {/* VS */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-surface-elevated border border-border flex items-center justify-center">
            <span className="font-bold text-text-secondary text-sm">VS</span>
          </div>
        </div>

        {/* Car B */}
        <div className="flex-1 max-w-xs">
          <div className="w-32 h-24 md:w-48 md:h-36 mx-auto rounded-2xl bg-surface border border-border flex items-center justify-center overflow-hidden">
            {carB.image ? (
              <img src={carB.image} alt={`${carB.make} ${carB.model}`} className="w-full h-full object-cover" />
            ) : (
              <span className="text-5xl">🚗</span>
            )}
          </div>
          <h2 className="mt-3 text-lg font-bold">{carB.make} {carB.model}</h2>
          <p className="text-sm text-text-muted">{carB.year} · {carB.trim} · {carB.performance.displacement_l}L</p>
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border">
            <span className="text-xl">🏆</span>
            <span className="font-semibold">{tldr.scoreB}/{totalSpecs} specs won</span>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Write ComparePage stub (full specs next task)**

```tsx
// src/pages/ComparePage.tsx
import { useParams, Link } from 'react-router-dom'
import { useCarData } from '../hooks/useCarData'
import { useComparison } from '../hooks/useComparison'
import CompareHero from '../components/Compare/CompareHero'

export default function ComparePage() {
  const { slugs } = useParams<{ slugs: string }>()
  const { cars, loading } = useCarData()

  const [slugA, slugB] = (slugs || '').split('-vs-')
  const { carA, carB, tldr } = useComparison(slugA || '', slugB || '', cars)

  if (loading) {
    return <div className="max-w-5xl mx-auto px-6 py-20 text-center text-text-muted">Loading...</div>
  }

  if (!carA || !carB || !tldr) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-bold text-text-muted">Comparison Not Found</h1>
        <p className="mt-4 text-text-secondary">One or both cars could not be found in our database.</p>
        <Link to="/search" className="mt-6 inline-block px-6 py-3 bg-primary text-white rounded-xl">
          Search Cars
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <CompareHero carA={carA} carB={carB} tldr={tldr} />
      {/* Spec sections will be added in next task */}
    </div>
  )
}
```

- [ ] **Step 4: Add compare route to App.tsx**

```tsx
import ComparePage from './pages/ComparePage'
// Inside <Routes>:
<Route path="/compare/:slugs" element={<ComparePage />} />
```

- [ ] **Step 5: Commit**

```bash
git add src/components/Compare/CompareHero.tsx src/hooks/useComparison.ts src/pages/ComparePage.tsx src/App.tsx
git commit -m "feat: add comparison page with hero, scores, and routing"
```

---

### Task 10: Comparison Page — TLDR Section and Spec Bars

**Files:**
- Create: `src/components/Compare/TldrSection.tsx`
- Create: `src/components/Compare/SpecRow.tsx`
- Create: `src/components/Compare/SpecSection.tsx`
- Modify: `src/pages/ComparePage.tsx`

**Interfaces:**
- Consumes: `TldrResult`, `Car`, `SpecGroup`, `SPEC_GROUPS`, `compareNumeric()`, `getSpecValue()`, `getBooleanValue()`, `getBarWidth()`
- Produces: `<TldrSection />`, `<SpecRow />`, `<SpecSection />`

- [ ] **Step 1: Write TldrSection component**

```tsx
// src/components/Compare/TldrSection.tsx
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { TldrResult } from '../../utils/comparison'

export default function TldrSection({ tldr, carAName, carBName }: { tldr: TldrResult; carAName: string; carBName: string }) {
  const [openA, setOpenA] = useState(true)
  const [openB, setOpenB] = useState(true)

  return (
    <div className="rounded-xl bg-surface border border-border overflow-hidden">
      {/* Car A advantages */}
      <div>
        <button
          onClick={() => setOpenA(!openA)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-surface-elevated/50 transition-colors"
        >
          <span className="font-semibold text-sm">Why is {carAName} better than {carBName}?</span>
          {openA ? <ChevronUp size={18} className="text-text-muted" /> : <ChevronDown size={18} className="text-text-muted" />}
        </button>
        {openA && (
          <div className="px-6 pb-4 space-y-2">
            {tldr.advantagesA.map((adv, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-success mt-0.5 flex-shrink-0">✓</span>
                <span>{adv.text}</span>
              </div>
            ))}
            {tldr.advantagesA.length === 0 && (
              <p className="text-sm text-text-muted">No clear advantages found.</p>
            )}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-border" />

      {/* Car B advantages */}
      <div>
        <button
          onClick={() => setOpenB(!openB)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-surface-elevated/50 transition-colors"
        >
          <span className="font-semibold text-sm">Why is {carBName} better than {carAName}?</span>
          {openB ? <ChevronUp size={18} className="text-text-muted" /> : <ChevronDown size={18} className="text-text-muted" />}
        </button>
        {openB && (
          <div className="px-6 pb-4 space-y-2">
            {tldr.advantagesB.map((adv, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-success mt-0.5 flex-shrink-0">✓</span>
                <span>{adv.text}</span>
              </div>
            ))}
            {tldr.advantagesB.length === 0 && (
              <p className="text-sm text-text-muted">No clear advantages found.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Write SpecRow component**

```tsx
// src/components/Compare/SpecRow.tsx
import type { Car } from '../../types/car'
import type { SpecField, Winner } from '../../types/car'
import { getSpecValue, getBooleanValue, getBarWidth, compareNumeric } from '../../utils/comparison'

interface SpecRowProps {
  field: SpecField
  carA: Car
  carB: Car
}

function formatNumeric(value: number | null, unit: string): string {
  if (value === null) return '—'
  if (unit) return `${value} ${unit}`
  return String(value)
}

export default function SpecRow({ field, carA, carB }: SpecRowProps) {
  const isBoolean =
    field.key.startsWith('safety.') ||
    field.key === 'performance.turbo' ||
    field.key === 'performance.supercharger' ||
    field.key === 'drivetrain.start_stop'

  const isStringField =
    field.key.includes('fuel_type') ||
    field.key.includes('drive_type') ||
    field.key.includes('transmission')

  if (isBoolean) {
    const valA = getBooleanValue(carA, field.key)
    const valB = getBooleanValue(carB, field.key)
    if (valA === null && valB === null) return null

    return (
      <div className="flex items-center py-3 border-b border-border last:border-b-0">
        <span className="w-40 flex-shrink-0 text-sm text-text-secondary">{field.label}</span>
        <div className="flex-1 flex">
          <span className="flex-1 text-center text-sm font-mono">
            {valA ? <span className="text-success">✔</span> : <span className="text-text-muted">✖</span>}
          </span>
          <span className="flex-1 text-center text-sm font-mono">
            {valB ? <span className="text-success">✔</span> : <span className="text-text-muted">✖</span>}
          </span>
        </div>
      </div>
    )
  }

  if (isStringField) {
    const parts = field.key.split('.')
    let valA: unknown = carA
    let valB: unknown = carB
    for (const p of parts) {
      valA = (valA as Record<string, unknown>)?.[p]
      valB = (valB as Record<string, unknown>)?.[p]
    }
    const strA = typeof valA === 'string' ? valA : null
    const strB = typeof valB === 'string' ? valB : null
    if (!strA && !strB) return null

    return (
      <div className="flex items-center py-3 border-b border-border last:border-b-0">
        <span className="w-40 flex-shrink-0 text-sm text-text-secondary">{field.label}</span>
        <div className="flex-1 flex">
          <span className="flex-1 text-center text-sm font-mono text-text-primary">{strA || '—'}</span>
          <span className="flex-1 text-center text-sm font-mono text-text-primary">{strB || '—'}</span>
        </div>
      </div>
    )
  }

  const valA = getSpecValue(carA, field.key)
  const valB = getSpecValue(carB, field.key)
  if (valA === null && valB === null) return null

  const maxVal = Math.max(valA ?? 0, valB ?? 0)
  const widthA = getBarWidth(valA, maxVal)
  const widthB = getBarWidth(valB, maxVal)
  const winner = compareNumeric(valA, valB, field.invert)

  return (
    <div className="py-3 border-b border-border last:border-b-0">
      <div className="flex items-center mb-1.5">
        <span className="w-40 flex-shrink-0 text-sm text-text-secondary">{field.label}</span>
        <div className="flex-1 flex gap-8">
          <div className="flex-1 flex items-center gap-2">
            <span className="text-sm font-mono text-text-primary min-w-[60px] text-right">
              {formatNumeric(valA, field.unit)}
            </span>
            {winner === 'a' && <span className="text-success text-xs font-bold">✓</span>}
          </div>
          <div className="flex-1 flex items-center gap-2">
            <span className="text-sm font-mono text-text-primary min-w-[60px] text-right">
              {formatNumeric(valB, field.unit)}
            </span>
            {winner === 'b' && <span className="text-success text-xs font-bold">✓</span>}
          </div>
        </div>
      </div>
      <div className="flex gap-8 ml-40">
        <div className="flex-1 h-2 bg-surface-elevated rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${widthA}%`,
              backgroundColor: winner === 'a' ? '#22C55E' : '#3B82F6',
            }}
          />
        </div>
        <div className="flex-1 h-2 bg-surface-elevated rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${widthB}%`,
              backgroundColor: winner === 'b' ? '#22C55E' : '#8B5CF6',
            }}
          />
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Write SpecSection component**

```tsx
// src/components/Compare/SpecSection.tsx
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { Car } from '../../types/car'
import type { SpecGroup } from '../../types/car'
import SpecRow from './SpecRow'

interface SpecSectionProps {
  group: SpecGroup
  carA: Car
  carB: Car
}

export default function SpecSection({ group, carA, carB }: SpecSectionProps) {
  const [open, setOpen] = useState(true)

  return (
    <div className="rounded-xl bg-surface border border-border overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-4 flex items-center gap-2 hover:bg-surface-elevated/50 transition-colors"
      >
        <span>{group.icon}</span>
        <h3 className="font-semibold flex-1 text-left">{group.title}</h3>
        {open ? <ChevronUp size={18} className="text-text-muted" /> : <ChevronDown size={18} className="text-text-muted" />}
      </button>
      {open && (
        <div className="px-6 pb-4">
          {group.fields.map((field) => (
            <SpecRow key={field.key} field={field} carA={carA} carB={carB} />
          ))}
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 4: Update ComparePage to use TLDR and SpecSections**

```tsx
// Add to src/pages/ComparePage.tsx, after CompareHero:
import TldrSection from '../components/Compare/TldrSection'
import SpecSection from '../components/Compare/SpecSection'
import { SPEC_GROUPS } from '../data/comparison'

// Inside the return, after </CompareHero>:
<div className="mt-8 space-y-6">
  <TldrSection tldr={tldr} carAName={`${carA.make} ${carA.model}`} carBName={`${carB.make} ${carB.model}`} />
  
  {SPEC_GROUPS.map((group) => (
    <SpecSection key={group.title} group={group} carA={carA} carB={carB} />
  ))}
</div>
```

- [ ] **Step 5: Remove unused import of Winner from SpecRow.tsx types — Winner is from comparison.ts**

Fix the SpecRow import:
```tsx
// In SpecRow.tsx, change:
import type { Car } from '../../types/car'
import type { SpecField, Winner } from '../../types/car'
// to:
import type { Car, SpecField } from '../../types/car'
// Winner type not needed as import here since compareNumeric returns it
```

- [ ] **Step 6: Commit**

```bash
git add src/components/Compare/TldrSection.tsx src/components/Compare/SpecRow.tsx src/components/Compare/SpecSection.tsx src/pages/ComparePage.tsx
git commit -m "feat: add TLDR section and spec comparison bars to compare page"
```

---

### Task 11: Radar Chart

**Files:**
- Create: `src/components/Compare/RadarChart.tsx`
- Modify: `src/pages/ComparePage.tsx` (add RadarChart)

**Interfaces:**
- Consumes: `Car` type, `getSpecValue()`
- Produces: `<RadarChart carA={Car} carB={Car} />`

- [ ] **Step 1: Write custom SVG RadarChart component**

```tsx
// src/components/Compare/RadarChart.tsx
import type { Car } from '../../types/car'

interface RadarAxis {
  key: string
  label: string
  invert: boolean
}

const AXES: RadarAxis[] = [
  { key: 'performance.horsepower', label: 'HP', invert: false },
  { key: 'efficiency.combined_mpg', label: 'MPG', invert: false },
  { key: 'efficiency.annual_fuel_cost', label: 'Fuel Cost', invert: true },
  { key: 'dimensions.curb_weight_lbs', label: 'Weight', invert: true },
  { key: 'efficiency.co2_g_mi', label: 'CO₂', invert: true },
]

function getValue(car: Car, key: string): number {
  const parts = key.split('.')
  let v: unknown = car
  for (const p of parts) v = (v as Record<string, unknown>)?.[p]
  return typeof v === 'number' ? v : 0
}

export default function RadarChart({ carA, carB }: { carA: Car; carB: Car }) {
  const size = 280
  const center = size / 2
  const radius = 110
  const levels = 5
  const angleSlice = (2 * Math.PI) / AXES.length

  // Compute normalized values (0-1) by finding max across both cars per axis
  const computePolygonPoints = (car: Car, color: string, opacity: number) => {
    return AXES.map((axis, i) => {
      const valA = getValue(carA, axis.key)
      const valB = getValue(carB, axis.key)
      const maxVal = Math.max(valA, valB) || 1

      let normalized: number
      if (axis.invert) {
        // For inverted, the smaller value gets the larger normalized value
        const minVal = Math.min(valA, valB)
        const carVal = getValue(car, axis.key)
        normalized = carVal === 0 ? 0 : (minVal / Math.max(carVal, 1))
      } else {
        normalized = getValue(car, axis.key) / maxVal
      }

      const angle = angleSlice * i - Math.PI / 2
      const x = center + radius * normalized * Math.cos(angle)
      const y = center + radius * normalized * Math.sin(angle)
      return { x, y }
    })
  }

  const pointsA = computePolygonPoints(carA, '#3B82F6', 0.3)
  const pointsB = computePolygonPoints(carB, '#8B5CF6', 0.3)

  const polygonPath = (points: { x: number; y: number }[]) =>
    points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z'

  return (
    <div className="rounded-xl bg-surface border border-border p-6">
      <h3 className="font-semibold mb-4 text-center">Radar Comparison</h3>
      <div className="flex justify-center">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* Grid circles */}
          {Array.from({ length: levels }).map((_, level) => {
            const r = (radius / levels) * (level + 1)
            return (
              <circle
                key={level}
                cx={center}
                cy={center}
                r={r}
                fill="none"
                stroke="#334155"
                strokeWidth="1"
              />
            )
          })}

          {/* Axis lines and labels */}
          {AXES.map((axis, i) => {
            const angle = angleSlice * i - Math.PI / 2
            const x = center + radius * Math.cos(angle)
            const y = center + radius * Math.sin(angle)
            const labelX = center + (radius + 25) * Math.cos(angle)
            const labelY = center + (radius + 25) * Math.sin(angle)
            return (
              <g key={axis.label}>
                <line x1={center} y1={center} x2={x} y2={y} stroke="#334155" strokeWidth="1" />
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#94A3B8"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  {axis.label}
                </text>
              </g>
            )
          })}

          {/* Car A polygon */}
          <path d={polygonPath(pointsA)} fill="#3B82F6" fillOpacity={0.2} stroke="#3B82F6" strokeWidth="2" />
          {/* Car B polygon */}
          <path d={polygonPath(pointsB)} fill="#8B5CF6" fillOpacity={0.2} stroke="#8B5CF6" strokeWidth="2" />

          {/* Points */}
          {pointsA.map((p, i) => (
            <circle key={`a-${i}`} cx={p.x} cy={p.y} r="4" fill="#3B82F6" />
          ))}
          {pointsB.map((p, i) => (
            <circle key={`b-${i}`} cx={p.x} cy={p.y} r="4" fill="#8B5CF6" />
          ))}
        </svg>
      </div>
      {/* Legend */}
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-bar-left" />
          <span className="text-xs text-text-secondary">{carA.make} {carA.model}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-bar-right" />
          <span className="text-xs text-text-secondary">{carB.make} {carB.model}</span>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Add RadarChart to ComparePage**

```tsx
// In ComparePage.tsx, add import:
import RadarChart from '../components/Compare/RadarChart'

// Add after the last SpecSection, before closing </div>:
<div className="mt-6">
  <RadarChart carA={carA} carB={carB} />
</div>
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Compare/RadarChart.tsx src/pages/ComparePage.tsx
git commit -m "feat: add SVG radar chart for visual comparison"
```

---

### Task 12: Category Page

**Files:**
- Create: `src/components/ui/FilterBar.tsx` (simple version)
- Create: `src/pages/CategoryPage.tsx`
- Modify: `src/App.tsx` (add /category/:category route)

**Interfaces:**
- Consumes: `useCarData()`, `getCarsByCategory()`, `getUniqueMakes()`
- Produces: `<CategoryPage />`

- [ ] **Step 1: Write CategoryPage**

```tsx
// src/pages/CategoryPage.tsx
import { useParams, Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useCarData } from '../hooks/useCarData'
import { getCarsByCategory, getUniqueMakes } from '../data/cars'

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>()
  const { cars, loading } = useCarData()
  const [selectedMake, setSelectedMake] = useState<string>('')

  const categoryCars = useMemo(() => {
    if (!category) return []
    return getCarsByCategory(category, cars)
  }, [category, cars])

  const makes = useMemo(() => getUniqueMakes(categoryCars), [categoryCars])

  const filtered = useMemo(() => {
    if (!selectedMake) return categoryCars
    return categoryCars.filter((c) => c.make === selectedMake)
  }, [categoryCars, selectedMake])

  if (loading) {
    return <div className="max-w-7xl mx-auto px-6 py-20 text-center text-text-muted">Loading...</div>
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold capitalize">{category} Cars</h1>
      <p className="text-text-secondary mt-2">{categoryCars.length} cars found</p>

      {/* Filter bar */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedMake('')}
          className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
            !selectedMake
              ? 'bg-primary text-white'
              : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
          }`}
        >
          All Makes
        </button>
        {makes.map((make) => (
          <button
            key={make}
            onClick={() => setSelectedMake(make)}
            className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
              selectedMake === make
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
            }`}
          >
            {make}
          </button>
        ))}
      </div>

      {/* Car grid */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((car) => (
          <Link
            key={car.id}
            to={`/car/${car.slug}`}
            className="p-4 rounded-xl bg-surface border border-border hover:border-primary transition-colors"
          >
            <div className="w-full h-40 rounded-lg bg-surface-elevated flex items-center justify-center overflow-hidden mb-4">
              {car.image ? (
                <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
              ) : (
                <span className="text-5xl">🚗</span>
              )}
            </div>
            <h3 className="font-semibold">{car.make} {car.model}</h3>
            <p className="text-sm text-text-muted">{car.year} · {car.trim}</p>
            <div className="flex gap-3 mt-3 text-xs text-text-secondary">
              {car.performance.horsepower && <span>{car.performance.horsepower} hp</span>}
              {car.efficiency.combined_mpg && <span>{car.efficiency.combined_mpg} mpg</span>}
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-text-muted">
          No cars found for this filter combination.
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Add route to App.tsx**

```tsx
import CategoryPage from './pages/CategoryPage'
// Inside <Routes>:
<Route path="/category/:category" element={<CategoryPage />} />
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/CategoryPage.tsx src/App.tsx
git commit -m "feat: add category page with make filter"
```

---

### Task 13: Trending Grid on Homepage

**Files:**
- Create: `src/components/Home/TrendingGrid.tsx`
- Modify: `src/pages/HomePage.tsx`

**Interfaces:**
- Consumes: `useCarData()`
- Produces: `<TrendingGrid />` with pre-selected popular car comparison pairs

- [ ] **Step 1: Write TrendingGrid with hardcoded popular pairs**

```tsx
// src/components/Home/TrendingGrid.tsx
import { Link } from 'react-router-dom'
import { useCarData } from '../../hooks/useCarData'
import { getCarBySlug } from '../../data/cars'

const POPULAR_PAIRS = [
  { slugA: 'toyota-camry-xse', slugB: 'honda-accord-touring' },
  { slugA: 'toyota-rav4-limited', slugB: 'honda-crv-touring' },
]

export default function TrendingGrid() {
  const { cars } = useCarData()

  const validPairs = POPULAR_PAIRS.filter(({ slugA, slugB }) => {
    const a = getCarBySlug(slugA, cars)
    const b = getCarBySlug(slugB, cars)
    return a && b
  })

  if (validPairs.length === 0) return null

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">Trending Comparisons</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {validPairs.map(({ slugA, slugB }) => {
          const carA = getCarBySlug(slugA, cars)!
          const carB = getCarBySlug(slugB, cars)!
          return (
            <Link
              key={`${slugA}-vs-${slugB}`}
              to={`/compare/${slugA}-vs-${slugB}`}
              className="p-6 rounded-xl bg-surface border border-border hover:border-primary transition-colors group"
            >
              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <div className="w-20 h-14 rounded-lg bg-surface-elevated flex items-center justify-center overflow-hidden mx-auto">
                    {carA.image ? (
                      <img src={carA.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl">🚗</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm font-medium group-hover:text-primary transition-colors">
                    {carA.make} {carA.model}
                  </p>
                  <p className="text-xs text-text-muted">{carA.year}</p>
                </div>
                <span className="text-text-muted font-bold text-lg">VS</span>
                <div className="text-center">
                  <div className="w-20 h-14 rounded-lg bg-surface-elevated flex items-center justify-center overflow-hidden mx-auto">
                    {carB.image ? (
                      <img src={carB.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl">🚗</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm font-medium group-hover:text-primary transition-colors">
                    {carB.make} {carB.model}
                  </p>
                  <p className="text-xs text-text-muted">{carB.year}</p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Add TrendingGrid to HomePage**

```tsx
// In HomePage.tsx, add import:
import TrendingGrid from '../components/Home/TrendingGrid'

// Add between <Hero /> and <CategoryGrid />:
<TrendingGrid />
```

- [ ] **Step 3: Commit**

```bash
git add src/components/Home/TrendingGrid.tsx src/pages/HomePage.tsx
git commit -m "feat: add trending comparisons grid to homepage"
```

---

### Task 14: Data Pipeline — Fetch Cars from APIs

**Files:**
- Create: `scripts/fetch-nhtsa.py`
- Create: `scripts/fetch-fuel-economy.py`
- Create: `scripts/build-data.py`

**Interfaces:**
- Consumes: NHTSA VPIC API (`https://vpic.nhtsa.dot.gov/api/`), fueleconomy.gov API (`https://www.fueleconomy.gov/ws/rest/`)
- Produces: `public/data/cars.json` with all cars merged from both sources

- [ ] **Step 1: Write NHTSA data fetcher**

```python
# scripts/fetch-nhtsa.py
"""Fetch car makes and models from NHTSA VPIC API."""
import requests
import json
import time
import sys

NHTSA_BASE = "https://vpic.nhtsa.dot.gov/api"

CAR_MAKE_IDS = [
    448,  # TOYOTA
    474,  # HONDA
    460,  # FORD
    467,  # CHEVROLET
    482,  # HYUNDAI
    449,  # NISSAN
    441,  # SUBARU
    471,  # MAZDA
    477,  # VOLKSWAGEN
    452,  # BMW
    479,  # MERCEDES-BENZ
    485,  # KIA
    465,  # JEEP
    464,  # RAM
    481,  # DODGE
    472,  # CHRYSLER
    480,  # GMC
    468,  # BUICK
    469,  # CADILLAC
    476,  # LINCOLN
    483,  # TESLA
    491,  # GENESIS
    455,  # AUDI
    4856, # LEXUS
    456,  # ACURA
    457,  # INFINITI
    488,  # VOLVO
    454,  # LAND ROVER
    498,  # PORSCHE
    462,  # MITSUBISHI
    466,  # MINI
    440,  # FIAT
    487,  # JAGUAR
    451,  # ALFA ROMEO
    458,  # MASERATI
    473,  # BENTLEY
    490,  # ROLLS-ROYCE
    493,  # FERRARI
    489,  # LAMBORGHINI
    501,  # BUGATTI
    486,  # ASTON MARTIN
    459,  # LOTUS
    453,  # MCLAREN
]

YEARS = list(range(2020, 2027))


def fetch_json(endpoint):
    url = f"{NHTSA_BASE}/{endpoint}?format=json"
    resp = requests.get(url, timeout=30)
    resp.raise_for_status()
    return resp.json()


def main():
    all_cars = []

    for make_id in CAR_MAKE_IDS:
        for year in YEARS:
            try:
                data = fetch_json(f"vehicles/GetModelsForMakeIdYear/makeId/{make_id}/modelYear/{year}/vehicleType/car")
                results = data.get("Results", [])
                for r in results:
                    all_cars.append({
                        "make": r.get("Make_Name", ""),
                        "model": r.get("Model_Name", ""),
                        "year": year,
                        "make_id": make_id,
                        "model_id": r.get("Model_ID"),
                    })
                time.sleep(0.1)  # Rate limit
            except Exception as e:
                print(f"Error for make_id={make_id}, year={year}: {e}", file=sys.stderr)
                continue

        print(f"Fetched {make_id}: {len([c for c in all_cars if c['make_id'] == make_id])} variants", file=sys.stderr)

    # Also fetch SUVs and trucks
    for make_id in CAR_MAKE_IDS[:10]:  # Limit to major makes for trucks/SUVs
        for year in YEARS:
            for vtype in ["truck", "mpv"]:
                try:
                    data = fetch_json(f"vehicles/GetModelsForMakeIdYear/makeId/{make_id}/modelYear/{year}/vehicleType/{vtype}")
                    results = data.get("Results", [])
                    for r in results:
                        all_cars.append({
                            "make": r.get("Make_Name", ""),
                            "model": r.get("Model_Name", ""),
                            "year": year,
                            "make_id": make_id,
                            "model_id": r.get("Model_ID"),
                        })
                    time.sleep(0.1)
                except Exception:
                    continue

    output_path = "scripts/data/nhtsa-cars.json"
    import os
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w") as f:
        json.dump(all_cars, f, indent=2)

    print(f"Total cars fetched: {len(all_cars)}")
    print(f"Written to {output_path}")


if __name__ == "__main__":
    main()
```

- [ ] **Step 2: Write fueleconomy.gov data fetcher**

```python
# scripts/fetch-fuel-economy.py
"""Fetch fuel economy data from fueleconomy.gov."""
import requests
import json
import time
import sys
import csv
import io

FUEL_BASE = "https://www.fueleconomy.gov/ws/rest"
CSV_URL = "https://www.fueleconomy.gov/feg/epadata/vehicles.csv"


def fetch_json(endpoint):
    url = f"{FUEL_BASE}/{endpoint}"
    headers = {"Accept": "application/json"}
    resp = requests.get(url, headers=headers, timeout=30)
    resp.raise_for_status()
    return resp.json()


def main():
    cars = []

    # Download full CSV dump
    print("Downloading fueleconomy.gov CSV...", file=sys.stderr)
    resp = requests.get(CSV_URL, timeout=60)
    resp.raise_for_status()

    reader = csv.DictReader(io.StringIO(resp.text))
    for row in reader:
        year = int(row.get("year", 0))
        if year < 2020 or year > 2026:
            continue

        car = {
            "make": row.get("make", ""),
            "model": row.get("model", ""),
            "year": year,
            "trim": row.get("trany", ""),
            "vehicle_class": row.get("VClass", ""),
            "performance": {
                "horsepower": None,
                "torque_lbft": None,
                "cylinders": int(row["cylinders"]) if row.get("cylinders") else None,
                "displacement_l": float(row["displ"]) if row.get("displ") else None,
                "turbo": row.get("tCharger") == "T",
                "supercharger": row.get("sCharger") == "S",
                "zero_to_60_s": None,
            },
            "efficiency": {
                "city_mpg": int(row["city08"]) if row.get("city08") else None,
                "highway_mpg": int(row["highway08"]) if row.get("highway08") else None,
                "combined_mpg": int(row["comb08"]) if row.get("comb08") else None,
                "co2_g_mi": int(row["co2TailpipeGpm"]) if row.get("co2TailpipeGpm") and row["co2TailpipeGpm"] != "-1" else None,
                "annual_fuel_cost": int(row["fuelCost08"]) if row.get("fuelCost08") else None,
                "fuel_type": row.get("fuelType1", ""),
                "ev_range_mi": int(row["range"]) if row.get("range") and row["range"] != "0" else None,
                "mpge": int(row["comb08"]) if row.get("fuelType1") == "Electricity" else None,
            },
            "dimensions": {
                "length_in": None,
                "width_in": None,
                "height_in": None,
                "wheelbase_in": None,
                "curb_weight_lbs": None,
                "gvwr_lbs": None,
                "cargo_cuft": None,
                "seating": None,
                "doors": None,
            },
            "drivetrain": {
                "drive_type": row.get("drive", ""),
                "transmission": row.get("trans_dscr", ""),
                "start_stop": row.get("startStop") == "Y",
            },
            "safety": {
                "front_airbags": True,
                "side_airbags": True,
                "knee_airbags": False,
                "abs": True,
                "tpms": True,
                "stability_control": True,
            },
        }
        cars.append(car)

    import os
    os.makedirs("scripts/data", exist_ok=True)
    with open("scripts/data/fuel-cars.json", "w") as f:
        json.dump(cars, f, indent=2)

    print(f"Fuel economy cars fetched: {len(cars)}", file=sys.stderr)
    print(f"Written to scripts/data/fuel-cars.json")


if __name__ == "__main__":
    main()
```

- [ ] **Step 3: Write build-data.py merger**

```python
# scripts/build-data.py
"""Merge NHTSA and fueleconomy.gov data into final cars.json."""
import json
import re
import sys


def slugify(text):
    return re.sub(r"[^a-z0-9-]", "", text.lower().replace(" ", "-").replace("_", "-"))


def normalize_make(make):
    return make.strip().title()


def normalize_model(model):
    return model.strip()


def match_cars(nhtsa_car, fuel_cars):
    n_make = normalize_make(nhtsa_car["make"])
    n_model = normalize_model(nhtsa_car["model"])
    n_year = nhtsa_car["year"]

    matches = [
        c for c in fuel_cars
        if normalize_make(c["make"]) == n_make
        and normalize_model(c["model"]).upper() == n_model.upper()
        and c["year"] == n_year
    ]
    return matches


def main():
    with open("scripts/data/nhtsa-cars.json") as f:
        nhtsa_cars = json.load(f)

    with open("scripts/data/fuel-cars.json") as f:
        fuel_cars = json.load(f)

    merged = []
    seen_ids = set()

    # Deduplicate NHTSA cars by make+model+year
    unique_nhtsa = {}
    for c in nhtsa_cars:
        key = (normalize_make(c["make"]), normalize_model(c["model"]), c["year"])
        if key not in unique_nhtsa:
            unique_nhtsa[key] = c

    for (make, model, year), nhtsa_car in unique_nhtsa.items():
        matches = match_cars(nhtsa_car, fuel_cars)
        fuel_match = matches[0] if matches else None

        car_id = slugify(f"{make}-{model}-{year}")
        if car_id in seen_ids:
            continue
        seen_ids.add(car_id)

        merged_car = {
            "id": car_id,
            "slug": slugify(f"{make}-{model}-{fuel_match['trim'] if fuel_match and fuel_match.get('trim') else str(year)}"),
            "make": make,
            "model": model,
            "year": year,
            "trim": "",
            "category": determine_category(
                fuel_match["vehicle_class"] if fuel_match else "",
                fuel_match["efficiency"]["fuel_type"] if fuel_match else None
            ),
            "image": "",
            "performance": fuel_match["performance"] if fuel_match else {
                "horsepower": None, "torque_lbft": None, "cylinders": None,
                "displacement_l": None, "turbo": False, "supercharger": False,
                "zero_to_60_s": None,
            },
            "efficiency": fuel_match["efficiency"] if fuel_match else {
                "city_mpg": None, "highway_mpg": None, "combined_mpg": None,
                "co2_g_mi": None, "annual_fuel_cost": None, "fuel_type": None,
                "ev_range_mi": None, "mpge": None,
            },
            "dimensions": fuel_match["dimensions"] if fuel_match else {
                "length_in": None, "width_in": None, "height_in": None,
                "wheelbase_in": None, "curb_weight_lbs": None, "gvwr_lbs": None,
                "cargo_cuft": None, "seating": None, "doors": None,
            },
            "drivetrain": fuel_match["drivetrain"] if fuel_match else {
                "drive_type": None, "transmission": None, "start_stop": False,
            },
            "safety": {
                "front_airbags": True, "side_airbags": True, "knee_airbags": False,
                "abs": True, "tpms": True, "stability_control": True,
            },
            "vehicle_class": fuel_match["vehicle_class"] if fuel_match else "",
        }

        if fuel_match:
            merged_car["trim"] = fuel_match.get("trim", "")

        merged.append(merged_car)

    with open("public/data/cars.json", "w") as f:
        json.dump({"cars": merged}, f, indent=2)

    print(f"Merged cars: {len(merged)}")
    print(f"Written to public/data/cars.json")


def determine_category(vclass, fuel_type=None):
    vclass_lower = vclass.lower()
    if fuel_type:
        ft = fuel_type.lower()
        if "electricity" in ft:
            return "electric"
        if "hybrid" in ft or "gas and electricity" in ft:
            return "hybrid"
    if "suv" in vclass_lower or "sport utility" in vclass_lower:
        return "suv"
    if "pickup" in vclass_lower or "truck" in vclass_lower:
        return "truck"
    if "van" in vclass_lower or "minivan" in vclass_lower:
        return "van"
    if "wagon" in vclass_lower:
        return "wagon"
    return "sedan"


if __name__ == "__main__":
    main()
```

- [ ] **Step 4: Run the pipeline**

```bash
mkdir -p public/data/images
python scripts/fetch-nhtsa.py
python scripts/fetch-fuel-economy.py
python scripts/build-data.py
```

Expected: `public/data/cars.json` created with merged car data.

- [ ] **Step 5: Commit**

```bash
git add scripts/ public/data/cars.json
git commit -m "feat: add Python data pipeline to fetch and merge car data"
```

---

### Task 15: GitHub Pages Deploy with GitHub Actions

**Files:**
- Create: `.github/workflows/deploy.yml`

**Interfaces:**
- Produces: Automatic deploy to `gh-pages` branch on push to `main`
- **Pre-requisite:** `public/data/cars.json` must exist in the repo (committed after running the data pipeline). The CI build does NOT fetch car data — it only builds the frontend from the committed JSON.

- [ ] **Step 1: Write deploy workflow**

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

      - name: Deploy to GitHub Pages
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2: Ensure vite.config.ts has correct base path**

```typescript
// Already set: base: './'
// If deploying to a custom domain or subpath, update accordingly.
```

- [ ] **Step 3: Commit**

```bash
git add .github/workflows/deploy.yml
git commit -m "ci: add GitHub Pages deploy workflow"
```

---

### Task 16: Polish — Responsive, Loading States, and Edge Cases

**Files:**
- Create: `src/components/ui/Skeleton.tsx`
- Modify: `src/components/Compare/SpecRow.tsx` (mobile responsive bars)
- Modify: `src/pages/ComparePage.tsx` (loading skeleton)
- Modify: `src/index.css` (animation utilities)

**Interfaces:**
- Consumes: All existing components
- Produces: Polished UX with loading states, mobile responsiveness, smooth transitions

- [ ] **Step 1: Write Skeleton component**

```tsx
// src/components/ui/Skeleton.tsx
export default function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-surface-elevated rounded ${className}`}
    />
  )
}
```

- [ ] **Step 2: Add compare page loading skeleton**

```tsx
// In ComparePage.tsx, replace loading return:
import Skeleton from '../components/ui/Skeleton'

// Loading state:
<div className="max-w-5xl mx-auto px-6 py-12">
  <div className="text-center">
    <div className="flex items-center justify-center gap-12">
      <div className="flex-1 max-w-xs">
        <Skeleton className="w-48 h-36 mx-auto rounded-2xl" />
        <Skeleton className="h-6 w-32 mx-auto mt-3" />
        <Skeleton className="h-4 w-24 mx-auto mt-2" />
      </div>
      <Skeleton className="w-12 h-12 rounded-full" />
      <div className="flex-1 max-w-xs">
        <Skeleton className="w-48 h-36 mx-auto rounded-2xl" />
        <Skeleton className="h-6 w-32 mx-auto mt-3" />
        <Skeleton className="h-4 w-24 mx-auto mt-2" />
      </div>
    </div>
  </div>
</div>
```

- [ ] **Step 3: Add mobile responsive spec rows**

The SpecRow already handles mobile by using flex layouts. Add a media query wrapper in the ComparePage:

```tsx
// In ComparePage, wrap spec sections with responsive container
// SpecRow already adapts — the flex layout stacks naturally
```

- [ ] **Step 4: Add fade-in animation CSS**

```css
/* Add to src/index.css */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fadeIn 0.4s ease-out forwards;
}
```

- [ ] **Step 5: Apply fade-in to ComparePage sections**

```tsx
// Wrap each SpecSection and CompareHero in:
<div className="animate-fade-in">
```

- [ ] **Step 6: Verify build**

```bash
npm run build
```

Expected: Build succeeds with no errors. `dist/` directory created.

- [ ] **Step 7: Commit**

```bash
git add src/components/ui/Skeleton.tsx src/pages/ComparePage.tsx src/index.css
git commit -m "feat: add loading skeletons, fade-in animations, and polish"
```

---

### Task 17: Compare Flow — Pick Second Car from Detail Page

**Files:**
- Modify: `src/components/Car/CarHero.tsx`
- Modify: `src/pages/ComparePage.tsx`

**Interfaces:**
- CarHero navigates to `/compare/toyota-camry-xse-vs-` (trailing dash, no second car)
- ComparePage detects single-car mode and renders a search UI to pick the second car

- [ ] **Step 1: Update CarHero to navigate to compare with only first car**

```tsx
// In src/components/Car/CarHero.tsx, replace the Compare button link:
<Link
  to={`/compare/${car.slug}-vs-`}
  className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
>
  Compare this car
  <ArrowRight size={18} />
</Link>
```

- [ ] **Step 2: Update ComparePage to handle single-car mode**

```tsx
// In src/pages/ComparePage.tsx, modify the slug parsing and add search UI:

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchInput from '../components/Search/SearchInput'
import { useSearch } from '../hooks/useSearch'
import type { Car } from '../types/car'

// Inside ComparePage, after parsing slugs:
const { slugs } = useParams<{ slugs: string }>()
const parts = (slugs || '').split('-vs-')
const slugA = parts[0] || ''
const slugB = parts[1] || '' // May be empty string if user came from "Compare this car"

const isSingleCarMode = slugA && !slugB

// For single-car mode, show search UI instead of comparison
if (isSingleCarMode && carA) {
  const navigate = useNavigate()
  const { query, setQuery, results } = useSearch(cars)
  
  const handleSelectSecond = (car: Car) => {
    navigate(`/compare/${slugA}-vs-${car.slug}`)
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 text-center">
      <h1 className="text-2xl font-bold mb-2">
        Compare {carA.make} {carA.model}
      </h1>
      <p className="text-text-secondary mb-8">
        Search for a second car to compare against
      </p>
      <div className="flex justify-center mb-8">
        <SearchInput query={query} setQuery={setQuery} results={results.map((c) => ({
          ...c,
          // Override click to select for comparison instead of navigating to detail
        }))} />
      </div>
      {/* Custom results list that navigates to compare */}
      {results.length > 0 && query.length >= 2 && (
        <div className="grid grid-cols-1 gap-2">
          {results.map((car) => (
            <button
              key={car.id}
              onClick={() => handleSelectSecond(car)}
              className="p-4 rounded-xl bg-surface border border-border hover:border-primary transition-colors text-left flex gap-4 items-center"
            >
              <div className="w-12 h-12 rounded-lg bg-surface-elevated flex items-center justify-center flex-shrink-0">
                <span className="text-xl">🚗</span>
              </div>
              <div>
                <div className="font-medium">{car.make} {car.model}</div>
                <div className="text-sm text-text-muted">{car.year} · {car.trim}</div>
              </div>
              <span className="ml-auto text-text-muted">→</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Rest of existing ComparePage for two-car mode stays the same...
```

Note: Since this modifies the search results to navigate differently in compare context, we use inline rendering rather than `<SearchResults />` which navigates to car detail.

- [ ] **Step 3: Commit**

```bash
git add src/components/Car/CarHero.tsx src/pages/ComparePage.tsx
git commit -m "feat: add pick-second-car compare flow from car detail page"
```

---

## Verification Checklist

After all tasks complete:

- [ ] `npm run dev` starts without errors
- [ ] Homepage renders hero, trending grid, category grid
- [ ] `/search?q=camry` finds Toyota Camry in results
- [ ] `/car/toyota-camry-xse` shows car detail with all specs
- [ ] `/compare/toyota-camry-xse-vs-honda-accord-touring` shows full comparison page:
  - Hero with car images, names, score cards
  - TLDR section with advantages for each car
  - Spec bars with proportional widths and green ✓ on winners
  - Radar chart
- [ ] `/category/sedan` shows sedans with make filter
- [ ] All pages responsive on mobile viewport
- [ ] 404 page renders for unknown routes
- [ ] `npm run build` produces `dist/` with no errors
- [ ] `dist/index.html` loads and routes work with HashRouter
