# Ayaz — Web Developer Portfolio

A premium, fully responsive personal portfolio built with **React + Vite**.
Warm yellow / golden-orange palette, oversized typography, a browser-style hero
frame and subtle motion throughout.

**Live site:** https://ayazsk1890-wq.github.io/
**Source:** https://github.com/ayazsk1890-wq/ayazsk1890-wq.github.io

---

## Quick start

Requires **Node.js 20.19+** (or 22.12+).

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:5173`).

```bash
npm run build     # production build in /dist
npm run preview   # preview the production build locally
```

---

## Where to edit your content

Everything you normally want to change lives in **one file**:

### `src/data/site.js`

| What | Where |
| --- | --- |
| Name, role, tagline | `site` |
| Email, location, availability | `site` |
| Navigation labels | `site.nav` |
| Hero labels | `site.labels` |
| Social links | `site.socials` |
| Section titles & descriptions | `headings` |
| About bio, facts | `about` |
| Skills cards | `skills` |
| Projects | `projects` |
| Services | `services` |
| Contact copy | `contact` |

Section order is in `src/App.jsx`.

### 1. Add your photo

1. Put your portrait in the `public/` folder, for example `public/profile.jpg`.
2. In `src/data/site.js` update:

```js
photo: '/profile.jpg',
photoIsPlaceholder: false,
```

Use a portrait-oriented image (around **900 × 1200px** is ideal). The hero crops
it with `object-fit: cover`, so keep your face in the upper-middle area.

The current `public/profile-placeholder.svg` is an illustrated placeholder,
shown with a small “Your portrait here” label. Setting
`photoIsPlaceholder: false` hides that label.

### 2. Add project screenshots and links

In the `projects` array:

```js
{
  title: 'Your project',
  category: 'Web App',
  description: 'One or two lines about the project.',
  tags: ['React', 'UI Design'],
  href: 'https://your-live-site.com',
  art: 0,               // fallback illustration (0, 1 or 2)
  image: '/project.jpg', // optional — file in /public
}
```

- `href: '#'` keeps the card as a placeholder (the click is disabled).
- External links open in a new tab automatically.
- With no `image`, the custom illustrated artwork is used.
- Add or remove items freely — the grid adapts.

### 3. Set your real contact details

Update these in `site.js`:

```js
email: 'you@yourdomain.com',
location: 'City, Country',
socials: [
  { label: 'GitHub', href: 'https://github.com/your-username' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username' },
  { label: 'Dribbble', href: 'https://dribbble.com/your-username' },
],
```

Also update the page title, description and social meta tags in `index.html`.

### 4. Change colors or type

Edit the design tokens in `src/styles/tokens.css`:

```css
--yellow-light: #ffe17a;
--yellow: #fec72d;
--gold: #fcb913;
--paper: #f7f7f5;
--ink: #111111;
```

Fonts (Archivo, Manrope and Instrument Serif) are loaded from Google Fonts in
`index.html`.

---

## Contact form

The form validates the fields and then opens the visitor's email app with a
pre-filled message — no backend, no signup, no cost.

**Prefer messages sent directly to your inbox?** Create a free
[Formspree](https://formspree.io) form and replace `handleSubmit` in
`src/components/Contact.jsx` with a POST request to your endpoint:

```js
const handleSubmit = async (event) => {
  event.preventDefault()
  const response = await fetch('https://formspree.io/f/YOUR_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  setStatus(response.ok ? 'Message sent — thank you!' : 'Something went wrong.')
}
```

Then update the form note in `site.js` (`contact.formNote`).

---

## Deploy for free

### Option A — Vercel (recommended, easiest)

1. Push the project to a GitHub / GitLab / Bitbucket repository.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Vercel auto-detects Vite. Confirm:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**. You get a free `*.vercel.app` URL, and every push updates it.

You can also deploy from the CLI by running `npx vercel` in the project folder.

### Option B — Netlify

1. Run `npm run build`.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag in the
   **`dist`** folder for an instant free site.
3. For automatic deploys, connect the Git repo under **Site settings → Build &
   deploy** and use:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

### Option C — GitHub Pages

This project is already deployed as a **user site** at
`https://ayazsk1890-wq.github.io/`, served from the `gh-pages` branch.
Because it lives at the root of the account, `base` stays at `/`.

To publish future edits:

```bash
npm run build
npx gh-pages -d dist -b gh-pages
```

GitHub Pages automatically refreshes within a minute or two. If you use a
**project site** instead (`https://username.github.io/repo-name/`), uncomment
and set the base path in `vite.config.js` first:

```js
base: '/repo-name/',
```

> If you deploy to a custom domain, keep `base` at `/`.

### Option D — Cloudflare Pages

Connect the repo, then set **Build command** `npm run build` and
**Build output directory** `dist`. The free tier is generous.

---

## Project structure

```
.
├── index.html                  # Title, meta tags, Google Fonts
├── public/
│   ├── favicon.svg
│   └── profile-placeholder.svg # Replace with your photo
├── src/
│   ├── App.jsx                 # Page order
│   ├── main.jsx
│   ├── data/site.js            # ← All editable content
│   ├── hooks/useActiveSection.js
│   ├── styles/                 # Tokens, base styles, animations
│   └── components/
│       ├── Header.jsx / .css   # Fixed nav + mobile menu
│       ├── Hero.jsx / .css     # Oversized name + ambient motion
│       ├── BrowserFrame.jsx    # Hero preview frame
│       ├── Marquee.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx        # Cards + custom project artwork
│       ├── Services.jsx
│       ├── Contact.jsx
│       ├── Footer.jsx
│       ├── SectionHeading.jsx
│       └── Reveal.jsx          # Scroll-in animation wrapper
└── vite.config.js
```

---

## Features

- React + Vite, no UI framework or paid dependencies
- Fully responsive down to small phones
- Functional anchor navigation with active-section highlighting
- Animated mobile menu, smooth scrolling, scroll-reveal effects
- CSS-only illustration system for project cards (no stock images)
- `prefers-reduced-motion` support
- Accessible labels, focus styles and semantic sections
- Contact form via `mailto:` + copy-to-clipboard email
- Zero production dependencies beyond React and Lucide icons

## Notes

- The bio, projects, links and location are **editable placeholders** — replace
  them with your real details.
- The current email (`hello@ayaz.dev`) and social URLs are placeholders.
- `profile-placeholder.svg` is intentionally illustrated rather than a fake
  person; swap in your own photo when ready.
- Built for personal use — make it yours.
