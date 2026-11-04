# Mansajandeep Singh: portfolio

Personal portfolio for Mansajandeep Singh, software developer and founder of [Rocky Tech](https://rockytech.ca).
Live at **https://mansajanportfolio.netlify.app**.

Built with Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS 4 and Motion.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out/
```

To preview the production build with the contact form working: `npm run preview` (http://localhost:8888).

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/site.ts` | Name, contact details, links (GitHub, LinkedIn, Rocky Tech), nav |
| `src/content/projects.ts` | Every project: featured rows, more websites, engineering work |
| `src/content/expertise.ts` | Technical expertise groups and where each was used |
| `src/content/capabilities.ts` | Advanced capabilities, each marked shipped / built / offered |
| `src/content/experience.ts` | Experience and education |
| `src/content/rockytech.ts` | Rocky Tech services and clients |
| `src/content/photos.ts` | Grande Prairie photos, their captions and credits |
| `src/components/` | Sections, layout, motion helpers and UI pieces |
| `src/app/globals.css` | Colours, fonts and shared styles (one bright theme) |
| `public/images/projects/` | Website screenshots (`-full` is the tall hover-scroll image) |
| `public/images/gp/` | Grande Prairie background photos from Wikimedia Commons (`-sm` is the phone size) |
| `public/images/me/` | Profile photo |
| `public/images/circuits/` | Circuits exported from the computer architecture lab files |

Copy lives in `src/content`, so most edits never touch a component.

## Contact form

The form posts to its own backend: a Netlify Function at `/api/contact` (`netlify/functions/contact.mts`).
It checks every field on the server with the same rules as the form (`src/lib/contact.ts`), filters spam
(a hidden honeypot field, a minimum time on the page, a link limit and a per-visitor rate limit), and emails
the message to you through [Resend](https://resend.com), with Reply-To set to the sender.

Set these in Netlify under **Site configuration → Environment variables**, then redeploy:

| Variable | What it does |
| --- | --- |
| `RESEND_API_KEY` | Required. An API key from resend.com. Without it the form shows an "Email it instead" link. |
| `CONTACT_TO_EMAIL` | Where messages go. Defaults to the email in `src/content/site.ts`. |
| `CONTACT_FROM_EMAIL` | Optional. Sender on a domain verified in Resend, e.g. `Mansajandeep Singh <hello@rockytech.ca>`. It can't be a Gmail or Outlook address. Without a valid one, Resend's test sender is used, which only delivers to your Resend login email, so set `CONTACT_TO_EMAIL` to that address. |
| `CONTACT_CONFIRMATION` | `off` stops the short "I got your message" email to the sender (only sent when `CONTACT_FROM_EMAIL` is set). |

To test the form on your computer, put the same variables in `.env.local` (never committed) and run
`npm run preview`. It builds the site and serves it at http://localhost:8888 with the backend running, the way
Netlify does. Plain `npm run dev` has no backend, so the form shows the "couldn't be sent" message there.

## Deploying

Netlify builds from this repository using `netlify.toml` (`npm run build`, publish `out/`), which also sets
security and caching headers. Netlify serves `out/404.html` for unknown pages automatically.

## Updating screenshots

Screenshots are 1440px-wide captures of each live site, saved as WebP: `-full` (1280×2400), `-hero`,
`-hero-sm` and `-mobile` (440×952). Keep the same sizes so the hover-scroll distance stays correct.

## Photos

The Grande Prairie background photos come from Wikimedia Commons under CC BY-SA licences. Each one is credited in
the footer (Photo credits), as the licence requires. If you swap in a photo, update `src/content/photos.ts`
so the credit stays correct; your own photos need no credit.
