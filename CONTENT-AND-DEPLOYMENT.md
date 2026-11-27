# Updating Content & Deploying `atulkayastha.com.np` to GitHub Pages

## 1. Updating Personal Content

All structured content is separated from presentation code inside `src/data/siteContent.ts`:

- **Biography, hero copy, languages, & contact links:** Edit `SITE_PROFILE` in `src/data/siteContent.ts`.
  - Replace `emailPlaceholder` and `linkedinPlaceholder` with your real email address and LinkedIn URL.
- **Experience & leadership:** Edit `EXPERIENCE_ENTRIES` and `LEADERSHIP_ENTRIES`.
- **Technical domains & positioning:** Edit `TECHNICAL_DOMAINS` (`depth` supports `'hands-on'`, `'researched'`, or `'conceptual'`).
- **Projects:** Edit `PROJECTS`.
- **Beyond the Terminal photographs:** Add optimized images (`.webp` or `.jpg`) inside `public/photos/` and set `imageSrc: '/photos/your-photo.webp'` plus `caption` on entries in `BEYOND_PHOTO_SLOTS`.
- **Technical Journal articles:** Drop `.md` files into `src/content/journal/` following `src/content/journal/README.md`.

---

## 2. Multi-Site GitHub Pages Setup (Same Account)

Your GitHub account (`Meowniak`) cleanly supports multiple custom domains across separate repositories:

- `Meowniak/meowniak.github.io` → `mandap.com.np` (already deployed — leave untouched)
- `Meowniak/canopyx` → `canopyx.mandap.com.np` (already deployed — leave untouched)
- Dedicated personal portfolio repository → `atulkayastha.com.np` (`public/CNAME` is pre-configured)

Because `public/CNAME` contains `atulkayastha.com.np`, Vite copies it into `dist/CNAME` on every build so GitHub Pages preserves your custom domain automatically. Since a custom domain serves at root (`/`), `vite.config.ts` keeps default root base path (`/`).

---

## 3. Clean Deployment Workflow

A static GitHub Actions workflow is configured at `.github/workflows/deploy.yml`:

1. Push this codebase to your `atulkayastha.com.np` repository on the `main` branch (or clean/replace the broken branch history if resetting that repo).
2. In GitHub: **Repository Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Under **Custom domain**, enter `atulkayastha.com.np` and enable **Enforce HTTPS** once DNS verification passes.
4. Ensure your `.com.np` DNS records for `atulkayastha.com.np` point to GitHub Pages A records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and/or `www` CNAME to `meowniak.github.io`.
5. Every push to `main` builds `dist/` and deploys automatically with zero backend dependencies.
