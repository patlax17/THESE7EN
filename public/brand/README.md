# The Se7en BK — Brand Assets

## Logo
Place your logo files here:

```
/public/brand/
├── logo.png          ← Primary logo (The Se7en mark)
├── logo-dark.png     ← Dark variant (on light backgrounds)
├── logo-white.png    ← White version (for dark overlays)
├── logo.svg          ← Vector version (recommended)
└── favicon.ico       ← 32×32 favicon
```

## Current Logo
The provided logo (`The Se7en` circular lockup) is stored as `/public/brand/logo.png`.

The Navbar uses `invert` CSS class to make it white on dark backgrounds. If you add a natively white/inverted logo, remove the `invert` class from `components/layout/Navbar.tsx` and `components/layout/Footer.tsx`.

## Replacing the Logo
1. Export your logo as PNG (recommend 400×120 minimum, transparent background)
2. Rename to `logo.png`
3. Drop into `/public/brand/`
4. Done — no code changes needed

## To Add an SVG Logo
1. Save as `logo.svg` in `/public/brand/`
2. In `Navbar.tsx`, change:
   ```tsx
   <Image src="/brand/logo.png" ... />
   ```
   to:
   ```tsx
   <Image src="/brand/logo.svg" ... />
   ```
