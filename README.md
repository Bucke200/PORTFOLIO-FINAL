# Srinjay Panja · Portfolio

A Next.js portfolio with TypeScript, locally served Inter and Newsreader fonts, Lucide icons and CSS animations. Moving the mouse anywhere on the page leaves a short trail of inverted squares. The trail fades at rest and clears on scroll. The Engineer and Researcher buttons switch the introduction with mouse, touch or keyboard. Edit the role summaries in `components/intro.tsx`. Headings decode on each return to view, other section entrances play once, and scroll position drives the progress bar, timeline and About photo. The site respects reduced motion and keeps section content readable without JavaScript.

## Local development

Use Node.js 22 and pnpm 10. Run `pnpm install --frozen-lockfile` and `pnpm dev`. Open [localhost:3000](http://localhost:3000).

- `pnpm lint` checks Biome rules and TypeScript.
- `pnpm build` and `pnpm start` build and serve the production version.
- `pnpm security-test` checks headers, form validation and rate limiting on a fresh local server. It uses six invalid submissions, which consume the local limit for 15 minutes. Set TEST_URL to use a different port.

## Editing

Update the profile, project data and experience in `app/page.tsx`. Replace `public/Srinjay_Panja_Resume.pdf` to update the download. The header avatar is `public/gengar.jpeg` and the intro portrait is `public/about.webp`. The About section uses `public/cafe.webp`. The chart summarizes attack AUC from the [DP-SGD manuscript](https://github.com/Bucke200/DP-SGD/blob/main/PAPER.md).

Stock photography from Unsplash is served locally as WebP.

- [workspace.webp](https://images.unsplash.com/photo-1497215728101-856f4ea42174)
- [seatsync.webp](https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3)
- [hisaab.webp](https://images.unsplash.com/photo-1528605248644-14dd04022da1)
- [phishnet.webp](https://images.unsplash.com/photo-1550751827-4bd374c3f58b)
- [swarantara.webp](https://images.unsplash.com/photo-1516280440614-37939bbacd81)

## Contact

By default the site links directly to email. To show the contact form, supply SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM and EMAIL_TO for both build and server runtime. For local development, use a git-ignored .env.local file and restart the dev server.

The API uses Nodemailer. Middleware limits contact requests to five per 15 minutes per IP, in memory per running instance. Use a trusted proxy that sets X-Forwarded-For. Multiple instances need a shared limiter for a global quota.
