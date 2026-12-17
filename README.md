# Egypt in Stone

An interactive React-based virtual museum showcasing five statues of ancient Egypt. The map tour shows where each statue was found along the Nile, giving visitors a sense of place, not just a picture. Visitors can filter the collection by stone material and inspect 3D models directly in the browser.

**Live Site:** https://asu-dmm-egypt-in-stone.vercel.app/

## Features

- **Interactive Map Tour (`Home`):** Map pins placed along the Nile with hover tooltips linking directly to each statue's detail page.
- **Filterable Collection (`Collection`):** Browse all five statues and filter by material (`Granite`, `Diorite`, `Limestone`, `Sandstone`).
- **3D Model Viewer (`Statue Page`):** Interactive `.glb` viewer built with Three.js and React Three Fiber, with orbit controls, auto-spin, and historical details paired with museum/heritage sources.
- **About & Credits (`About`):** Project overview, team roster, and asset attributions.
- **SPA Routing:** Configured with `vercel.json` rewrites so refreshing nested routes works smoothly on Vercel.

## Tech Stack

- **Frontend:** React, React Router
- **3D Rendering:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Build Tool:** Vite
- **Styling:** Custom CSS
- **Deployment:** Vercel

## Project Structure

```text
├── public/
│   ├── images/          # Statue thumbnails (.webp) and map assets
│   └── models/          # 3D models (.glb)
├── src/
│   ├── components/      # ModelViewer, ItemCard, Navbar, Footer
│   ├── data/
│   │   └── statues.js   # Centralized statue metadata, paths, and sources
│   ├── pages/           # Home, Collection, ItemPage, About
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── vercel.json          # SPA rewrite rule for client-side routing
└── package.json
```

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd <your-project-folder>
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   ```
4. **Build for production:**
   ```bash
   npm run build
   ```
   *(Optional: preview the production build locally with `npm run preview`.)*

## Deployment (Vercel)

This project includes a `vercel.json` rewrite rule (`/(.*)` → `/index.html`) so direct visits and refreshes on nested routes (such as `/collection` or individual statue pages) do not return a 404.

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

## Credits

### 3D Models
- **Bust of Nefertiti:** [Nefertiti's Bust (like in the museum)](https://sketchfab.com/3d-models/nefertitis-bust-like-in-the-museum-ce5b14926e494558ab584375a8d63ca7) by C. Yamahata — CC Attribution via Sketchfab.
- **Seated Statue of Khafre:** [Statue of Khafre - Egyptian Museum, Cairo](https://sketchfab.com/3d-models/statue-of-khafre-egyptian-museum-cairo-071b25978c054c73bd179f89c33a5ffe) by danderson4 — CC Attribution via Sketchfab.
- **Colossi of Ramesses II:** [Ramesses II](https://sketchfab.com/3d-models/ramesses-ii-3c428e07649b4d3b8cc64409f44f3e0f) by danielpett — CC0 Public Domain via Sketchfab.
- **Ptolemaic King Statue (placeholder):** [Placeholder](https://sketchfab.com/3d-models/placeholder-gear-d91643759d3645bf811dff22b8dac5f3) by asd11 — CC Attribution via Sketchfab.
- **Colossus of Akhenaten:** [Colossus of Akhenaten](https://sketchfab.com/3d-models/akhenaten-3d56e0c9b6d14b52a665a1c53b4060be) by CISMAS — CC Attribution via Sketchfab.

### Historical Sources
- **Ptolemaic King Statue:** [Egyptian Museum Cairo](https://egyptianmuseumcairo.eg/artefacts/colossal-statue-of-alexander-ii/) / [Grand Egyptian Museum](https://gem.eg/en/collection/artefacts/colossus-of-a-ptolemaic-king-1)
- **Seated Statue of Khafre:** [Egyptian Museum Cairo](https://egyptianmuseumcairo.eg/artefacts/statue-of-khafre/)
- **Bust of Nefertiti:** [Staatliche Museen zu Berlin (Neues Museum)](https://www.smb.museum/en/museums-institutions/aegyptisches-museum-und-papyrussammlung/collection-research/bust-of-nefertiti/)
- **Colossus of Akhenaten:** [Egyptian Museum Cairo](https://egyptianmuseumcairo.eg/artefacts/colossus-of-amenhotep-iv-akhenaten/)
- **Colossi of Ramesses II:** [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/88/)

### Map & Photos
- **Egypt map:** “Egypt location map” — [Author], Wikimedia Commons, [License].

## AI Use Log

- Used an AI assistant (Gemini) to help debug Three.js / React Three Fiber camera framing and `OrbitControls` behavior, fix Vite production asset paths and Vercel SPA routing, clean up CSS card alignment and layout issues, and draft/refine statue descriptions, `About.jsx`.