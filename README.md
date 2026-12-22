# Santa Spin — Christmas Secret Santa Gift Exchange PWA

A mobile-first, 100% offline-capable **React 19 Progressive Web App (PWA)** styled like a tactile vintage Christmas comic board game. Built with **React 19**, **Vite**, **Tailwind CSS v4**, and **vite-plugin-pwa**.

**Live App:** https://elvisctf.github.io/gift-exchange-react/

---

## Key Features

- **Playful Holiday Board-Game UI**: Warm cream paper-grain backdrop, thick evergreen/espresso ink outlines, hard offset drop shadows, chunky rounded display typography (`Fredoka` & `Nunito`), springy press-and-bounce controls, and original custom SVG cartoon illustrations (zero raw emojis).
- **Dynamic Gift-Tag Participant Setup**:
  - Type names one by one (`Enter` or tap **Add**) or paste comma/newline-separated lists.
  - Automatic live player counter badge (requires at least 3 players).
  - Inline edit, remove, clear, or one-tap **Sample 8 Players** fill.
  - Guaranteed **uniform random derangement algorithm**—nobody ever draws themselves, and the last player is never stuck with a dead-end match.
- **Two Selectable Game Modes**:
  1. **Simple Mode (Instant Match)**: Tap the chunky **Assign All Gifts** button to generate all pairings at once on illustrated gift-tag cards, complete with optional **Tap to Peel / Reveal** privacy covers per card, **Reshuffle**, and a timestamped **Master List**.
  2. **Prize Wheel Mode (One-by-One Spin)**: Pass-the-phone privacy screens between turns, an HTML5 Canvas game-show prize wheel with alternating festive wedges, a springy brass top flapper that clicks past pegs (with optional synthesized sound effects), smooth deceleration, and celebratory paper confetti. Claimed recipients are removed after each spin while pre-validated derangement guarantees valid picks through the final player. Includes a spoiler-protected **Host Master List** behind a confirmation prompt.
- **Timestamped Local History (`localStorage`)**:
  - Persists active sessions and completed draws with `createdAt`, `updatedAt`, and per-spin `revealedAt` ISO timestamps formatted via `Intl.DateTimeFormat`.
  - Displays a verified draw timestamp badge on the Master List and archives completed sessions into the **Past Draws** history drawer.
- **100% Offline PWA & Custom Cartoon Icons**:
  - Pre-caches all app assets, icons, and fonts via `vite-plugin-pwa` (`registerType: 'autoUpdate'`).
  - Includes custom generated PNG icons (`192×192`, `512×512`, `512×512` maskable with safe-zone padding, and `180×180` Apple Touch Icon).
  - Built-in Android `beforeinstallprompt` install banner and subtle iOS Safari install tip.

---

## Local Setup Commands

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev

# 3. Build the production PWA bundle (type-check + Vite + Service Worker)
npm run build

# 4. Preview the production build locally
npm run preview
```

To regenerate the custom cartoon PNG icons in `public/icons/` from `scripts/generate-icons.mjs`:

```bash
npm run generate:icons
```

---

## Installing the PWA on Mobile

### iOS (Safari)
1. Open the deployed Santa Spin URL in **Safari** on your iPhone or iPad.
2. Tap the **Share** button (square with an upward arrow) in Safari's toolbar.
3. Scroll down and tap **Add to Home Screen**.
4. Confirm the name (**Santa Spin**) and tap **Add**.
5. Launch **Santa Spin** from your Home Screen—it opens full-screen (`standalone`) and works 100% offline.

### Android (Chrome)
1. Open the deployed Santa Spin URL in **Google Chrome**.
2. Tap the **Install** button on the in-app **Install Santa Spin App** banner (or tap Chrome's **⋮ menu → Add to Home screen / Install app**).
3. Confirm installation—the adaptive maskable icon is added to your Home Screen and app drawer for full offline play.

---

## GitHub Pages Deployment & Base Path Configuration

This repository includes an automated GitHub Actions workflow at `.github/workflows/deploy.yml` that builds and deploys `dist/` to GitHub Pages on every push or merge to `main`.

### Configuring Your Repository Base Path
In `vite.config.ts`, the Vite `base`, `manifest.start_url`, `manifest.scope`, and icon paths are driven by `VITE_BASE_PATH`:

- **Automatic in GitHub Actions**: `.github/workflows/deploy.yml` automatically sets `VITE_BASE_PATH=/${{ github.event.repository.name }}/` so it matches `https://<username>.github.io/<repo-name>/` without manual edits.
- **Manual / Local Production Build**: If your repository name is different from `gift-exchange-react`, either pass `VITE_BASE_PATH` when building:
  ```bash
  VITE_BASE_PATH=/your-repo-name/ npm run build
  ```
  or update the fallback string `'/gift-exchange-react/'` in `vite.config.ts`.
- **Enable GitHub Pages in Repository Settings**: Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
