# Linh Dao — Portfolio

Next.js website built from my Figma designs. Pages: Home, About, and three case studies (bo, The Nest, CityLegends).

## Run it on your computer

You need **Node.js 20 or newer** (download the LTS version from nodejs.org).

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The page reloads automatically when you save a file.

## Put it online with Vercel

1. Create a free account at **github.com** and a new **empty** repository (for example `portfolio`).
2. Upload this folder to it. The easiest way is GitHub Desktop: *File → Add local repository → Publish*.
   (Don't upload `node_modules` or `.next`. The `.gitignore` file already excludes them.)
3. Go to **vercel.com**, sign in with GitHub, click **Add New → Project** and import the repository.
4. Leave all the settings as they are (Vercel detects Next.js automatically) and click **Deploy**.
   About a minute later you get a link like `portfolio-linhdao.vercel.app`.
5. From then on, every change you push to GitHub goes live automatically.
6. Optional: add your own domain under *Project → Settings → Domains*.

## Where to change things

| What | File |
|---|---|
| Email, phone, LinkedIn, CV link | `lib/site.ts` |
| Home page | `app/page.tsx` |
| About page | `app/about/page.tsx` |
| Education / experience cards (scrapbook) | `components/Scrapbook.tsx` |
| "Four ideas" text | `components/Ideas.tsx` |
| Case studies | `app/work/bo/page.tsx`, `app/work/the-nest/page.tsx`, `app/work/citylegends/page.tsx` |
| Colours, fonts, spacing | `app/globals.css` (top of file) |

### Before you publish (TODO)
- [ ] **Images:** the images in `public/images/` are cropped from screenshots, so they're a bit low-res.
      Export the originals from Figma at 2x as JPG/WebP and overwrite the files, keeping the **same file names**.
- [ ] **CV:** add your CV as `public/cv.pdf`.
- [ ] **LinkedIn:** paste your profile URL into `lib/site.ts`.
- [ ] **Scrapbook placeholders:** replace `[COLLEGE NAME]`, `[SCHOOL NAME]` and `[ROLE / PROJECT]` in `components/Scrapbook.tsx`, or delete those rows.
- [ ] **bo case study:** some small text wasn't readable in my screenshots, so it has draft copy (journey map, persona details, ideation clusters, MoSCoW). Check it against your Figma file.
- [ ] **CityLegends reels:** replace the placeholder view counts. To show real clips, put MP4s in `public/videos/`
      and swap the `<img>` for `<video src="/videos/clip.mp4" muted loop playsInline autoPlay />`.

## Interactions included
- Custom cursor with labels ("Open", "Drag", "Copy"…). Turned off on touch screens.
- Headlines that slide up line by line on scroll; sections that fade in.
- Colour wipe between pages, in the colour of the page you're going to.
- Project panels that stack on top of each other as you scroll (desktop).
- Phone mockups that tilt toward the cursor; the "Save together" sticker spins faster on hover.
- Orbit rings that drift with the mouse.
- Draggable scrapbook cards on the About page.
- "Four ideas" accordion.
- Click to copy the email address and the Nest colour hex codes.
- IA cards that flip, and user-flow pills that light up in order.
- CityLegends stats that count up, plus a gallery with a lightbox (arrow keys and Esc work).
- If someone has "reduce motion" turned on, all of this switches to simple fades.

## Fonts
Self-hosted via npm (`@fontsource`): Instrument Serif (display), DM Sans (body), DM Mono, Archivo Black, Modak.
If your Figma file uses a different serif, install it (`npm i @fontsource/<font-name>`), import it in `app/layout.tsx`,
and change `--font-serif` in `app/globals.css`.
