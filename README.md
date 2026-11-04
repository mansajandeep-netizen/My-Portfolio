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

To preview the production build: `npx serve out`.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/site.ts` | Name, contact details, links (GitHub, LinkedIn, Rocky Tech), nav |
| `src/content/projects.ts` | Every project: featured rows, more websites, engineering work |
| `src/content/expertise.ts` | Technical expertise groups and where each was used |
| `src/content/capabilities.ts` | Advanced capabilities, each marked shipped / built / offered |
| `src/content/experience.ts` | Experience and education |
| `src/content/rockytech.ts` | Rocky Tech services and clients |
| `src/components/` | Sections, layout, motion helpers and UI pieces |
| `src/app/globals.css` | Design tokens for both themes, and shared styles |
| `public/images/projects/` | Website screenshots (`-full` is the tall hover-scroll image) |

Copy lives in `src/content`, so most edits never touch a component.

## Contact form

The form is handled by **Netlify Forms**: `public/__forms.html` registers a form named `contact`, and the
form on the page posts to it in the background. Spam is filtered by a hidden honeypot field plus Netlify's
own spam filtering. Nothing is sent when running locally; the form shows a "couldn't send" message with a
pre-filled email link instead.

One-time setup in the Netlify dashboard:

1. **Forms → Enable form detection**, then redeploy.
2. **Forms → Form notifications → Add notification → Email notification** to get each message by email.

## Deploying

Netlify builds from this repository using `netlify.toml` (`npm run build`, publish `out/`), which also sets
security and caching headers. Netlify serves `out/404.html` for unknown pages automatically.

## Updating screenshots

Screenshots are 1440px-wide captures of each live site, saved as WebP: `-full` (1280×2400), `-hero`,
`-hero-sm` and `-mobile` (440×952). Keep the same sizes so the hover-scroll distance stays correct.
