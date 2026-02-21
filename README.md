# The Se7en BK — Website

Brooklyn's premier creative cultural venue. Built with Next.js 14 (App Router), TypeScript, TailwindCSS, and Framer Motion.

---

## Getting Started

```bash
cd "THE SE7EN"
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Email Setup (Required for forms to work)

The site uses Gmail SMTP via Nodemailer. Set up an [App Password](https://myaccount.google.com/apppasswords):

Edit `.env.local`:
```env
EMAIL_FROM=your.gmail@gmail.com
EMAIL_PASSWORD=your-16-char-app-password
```

All form submissions will email **se7enbkevents@gmail.com**.

---

## How to Update Weekly Events

Event data lives in `/content/events.json`. It's a simple JSON array — edit it like a CMS.

**Adding a new event:**
```json
{
  "id": "unique-id",
  "slug": "url-friendly-slug",
  "title": "Event Title",
  "subtitle": "Short subtitle",
  "date": "2026-03-05",
  "time": "7:00 PM – 11:00 PM",
  "category": "music",
  "tags": ["Live Music", "Open Mic"],
  "description": "Event description here.",
  "capacity": "Limited capacity",
  "price": "$0 — Free",
  "rsvpUrl": "https://your-rsvp-link.com",
  "image": "/images/your-event-image.jpg",
  "featured": false,
  "recurring": false
}
```

**Categories:** `fashion` · `music` · `creative` · `corporate` · `college`

**Featured events** appear in the hero grid on the homepage (max 2).

---

## How to Swap the Logo

1. Export your logo as PNG with transparent background
2. Rename to `logo.png`
3. Replace `/public/brand/logo.png`
4. No code changes needed

Full instructions: `/public/brand/README.md`

---

## How to Replace Gallery Images

1. Add your images to `/public/images/`
2. Update references in:
   - `content/events.json` (per-event `image` field)
   - `app/gallery/page.tsx` (`galleryImages` array)
   - `app/page.tsx` (gallery preview section)

Supported formats: JPG, PNG, WebP

---

## Yelp Import Checklist

Manually verify and update these fields from Yelp:

- [ ] **Phone number** — add to `components/layout/Footer.tsx` + `app/visit/page.tsx`
- [ ] **Verified hours** — update `app/visit/page.tsx` hours table
- [ ] **Yelp rating / reviews** — optionally embed widget or link
- [ ] **Amenities** (parking, outdoor seating, etc.) — add to FAQ in `app/visit/page.tsx`
- [ ] **Price range** — currently set to `$$` in StructuredData, verify on Yelp
- [ ] **Category tags from Yelp** — review for SEO keyword alignment

---

## Site Structure

```
app/
├── page.tsx                    → Home
├── events/
│   ├── page.tsx                → Events listing
│   └── [slug]/page.tsx         → Event detail
├── living-room-series/page.tsx → Living Room Series
├── private-events/page.tsx     → Private Events
├── gallery/page.tsx            → Gallery
├── visit/page.tsx              → Visit / Map / FAQ
├── contact/page.tsx            → Contact / Press
├── api/
│   ├── contact/route.ts        → Form email handler
│   └── performer-submission/   → Performer form handler
├── sitemap.ts                  → Auto-generates sitemap.xml
└── robots.ts                   → Auto-generates robots.txt

content/
└── events.json                 → Edit this to update events

public/
├── brand/
│   └── logo.png                → Replace to swap logo
└── images/
    └── *.jpg                   → All site images (replace freely)
```

---

## Deploy on Vercel

```bash
# Push to GitHub, then connect repo to Vercel
# Add environment variables in Vercel dashboard:
# EMAIL_FROM + EMAIL_PASSWORD
```

---

## Target Keywords (SEO)
- Afrocentric venue Brooklyn
- Creative event space Brooklyn
- NYFW afterparty venue Brooklyn
- Cultural lounge Washington Ave Brooklyn
- Open mic Brooklyn Wednesday
- Fashion event space Brooklyn
- Living Room Series Brooklyn
- Black creative venue NYC
