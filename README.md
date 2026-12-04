# Yumzo landing page

Next.js (App Router) + TypeScript + Tailwind CSS v4. One page at `/`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things live

- `data/products.ts`: every product name, gram count, price, tag, description and the sample ingredient label.
- `lib/protein.ts`: the calculator maths (`calculateProtein`), with the multipliers per goal.
- `app/globals.css`: brand tokens (colours, block shadows, radius) and the shared component styles (`.btn`, `.yz-card`, `.tag`, `.badge`, `.callout`, `.stripes`, `.arch`).
- `components/`: one file per page section, plus `Logo`, `ProteinBadge` and `ArchPack`.

## Placeholders

Search the codebase for `PLACEHOLDER` and `TODO` to find everything still to fill in.
