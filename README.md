# أيُّ كوكبٍ أنت؟ — Planets Personality Quiz

A right-to-left (Arabic) personality quiz that reveals which planet matches your
personality. Built with **React + Vite + TypeScript**, **Tailwind CSS**,
**Framer Motion**, and **react-three-fiber / drei** for the 3D `.glb` planets.
Uses the ReactBits **TargetCursor** and **Particles** components, the **Mada**
Arabic font, and an interactive milky-way starfield background.

## Screens

1. **Loading** – shows `3d.glb` for the first ~1 second.
2. **Start** – the `3d.glb` object rotates in, with the start button.
3. **Name** – asks for the user's first name (idle / typing input states).
4. **Quiz** – 10 questions, single choice each, with the Choice states
   (default / hover / chosen) and Navigation buttons (disabled / enabled / hover).
5. **Result** – reveals the winning planet: the animated "Planet obj" frame
   expands and the 3D planet scales in, with the planet's description.

The scoring follows `Planet Calc Guidelines.txt`: each choice adds a point to the
planets it maps to; the highest total wins, and ties are broken at random.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

Build for production:

```bash
npm run build    # outputs to /dist
npm run preview  # preview the production build
```

## Project structure

```
public/
  models/        # all .glb planets + 3d.glb (loading object)
  textures/      # 2k_stars_milky_way.jpg  (placeholder — swap in your own)
src/
  components/    # PrimaryButton, NavButton, ChoiceCard, Background, Footer
    reactbits/   # TargetCursor, Particles
  screens/       # Loading, Start, Name, Quiz, Result
  three/         # ModelCanvas + PlanetModel (.glb loader & sizing)
  data/          # questions.ts (+ scoring) and planets.ts (descriptions)
```

## Swapping the background image

A placeholder starfield lives at `public/textures/2k_stars_milky_way.jpg`.
Replace that file with your real `2k_stars_milky_way.jpg` (keep the same name) —
no code changes needed.

## Editing the creator links / text

The footer links are in `src/components/Footer.tsx`:
`محمد الخياط` → https://x.com/ALKHIA6 and `أضواء الغامدي` → https://x.com/a_xlh7.

---

## Deploying

The repo already includes `netlify.toml` and `vercel.json` (SPA rewrites + build
settings), so both hosts work out of the box.

### Option A — Netlify

**Easiest (drag & drop):**
1. Run `npm run build` locally to produce the `dist/` folder.
2. Go to https://app.netlify.com/drop and drag the **`dist`** folder onto it.

**Git-based (auto-deploy on push):**
1. Push this folder to a GitHub/GitLab repo.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build command `npm run build`, publish directory `dist` (auto-filled from
   `netlify.toml`). Click **Deploy**.

### Option B — Vercel

**CLI:**
```bash
npm i -g vercel
vercel          # follow prompts; accept the detected Vite settings
vercel --prod   # promote to production
```

**Dashboard (Git-based):**
1. Push this folder to GitHub.
2. In Vercel: **Add New → Project** → import the repo.
3. Framework preset **Vite** is auto-detected (build `npm run build`,
   output `dist`). Click **Deploy**.

### Notes
- The `.glb` files total ~60 MB. They are served as static assets from
  `public/models`. Both Netlify and Vercel handle this fine; the first load of a
  planet model may take a moment on slow connections (all models are preloaded
  in the background after the app boots).
- `node_modules` and `dist` are git-ignored; run `npm install` after cloning.
