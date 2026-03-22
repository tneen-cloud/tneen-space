This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

Fonts are loaded with [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (JetBrains Mono + Orbitron) — no runtime `@import` from Google CSS.

## Security & production

- **Headers & CSP:** `middleware.ts` sets security headers; **Content-Security-Policy** and **HSTS** apply in production only.
- **Input handling:** `lib/security/terminal-input.ts` — terminal input is control-stripped, length-capped, and agent targets are hostname-validated (`openClaw` uses the same sanitization).
- **Links:** `components/SafeExternalLink.tsx` — only `https:` URLs become real links; `rel="noopener noreferrer"` on external targets.
- **Config:** `reactStrictMode: true`, `poweredByHeader: false` in `next.config.mjs`.
- **Disclosure:** See `SECURITY.md`. Overview page: `/security`.

```bash
npm run typecheck
npm run audit
npm run build
```

No application can honestly guarantee “zero vulnerabilities.” This repo uses **defense in depth** and safe defaults; keep dependencies patched and run your own assessments before launch.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
