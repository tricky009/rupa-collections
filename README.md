# RUPA COLLECTIONS – Computer Embroidery Works

A responsive, deployment-ready React + TypeScript + Tailwind CSS boutique website for **RUPA COLLECTIONS – Computer Embroidery Works** in Anakapalli, Andhra Pradesh.

## Quick Commands

```bash
npm install
npm run dev      # Start local development server
npm run build    # Type-check and build production bundle in dist/
npm run preview  # Preview production bundle locally
```

## Publishing to GitHub & Free GitHub Pages Link

1. Create a new repository on GitHub (for example, `rupa-collections`) at https://github.com/new.
2. Push this folder to GitHub:
   ```bash
   git remote add origin https://github.com/<YOUR-USERNAME>/rupa-collections.git
   git branch -M main
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**, under **Build and deployment → Source** select **GitHub Actions**.
4. Your free live mobile + desktop link will be published automatically at:
   `https://<YOUR-USERNAME>.github.io/rupa-collections/`

## Updating Products, Gallery Photos & Business Details

All boutique text, products, embroidery showcases, reviews, and gallery entries live in:

- `src/data/boutiqueData.ts`

### Replacing Gallery Placeholders or Product Images
1. Add your boutique photographs inside `public/images/` (or `public/images/gallery/`).
2. Open `src/data/boutiqueData.ts` and update the `image` path on any product or gallery item (e.g., `images/gallery/shop-photo-1.jpg`, and set `isOwnerPlaceholder: false` on gallery items once replaced with your real shop photo).
3. Update `BUSINESS_INFO.instagramUrl` with your official Instagram link when ready.
