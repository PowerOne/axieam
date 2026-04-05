# AxiaEAM — Marketing site

Single-page Next.js landing site for the AxiaEAM enterprise fixed asset management brand.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical and Open Graph URL (e.g. `https://your-domain.vercel.app`) |
| `NEXT_PUBLIC_USE_NETLIFY_FORMS` | Set to `true` on **Netlify** so the “Request a Demo” form submits via Netlify Forms (`POST /` as `application/x-www-form-urlencoded`). If unset, demo requests use `POST /api/contact` instead. |

## Netlify Forms (demo request)

The demo panel uses `data-netlify="true"`, `form-name=demo-request`, field names `name`, `email`, `company`, `message`, and a honeypot (`bot-field`). Enable Netlify handling by setting `NEXT_PUBLIC_USE_NETLIFY_FORMS=true` in the Netlify UI and use the [Next.js runtime plugin](https://docs.netlify.com/frameworks/next-js/overview/). Partner registration continues to use `POST /api/partner`.

## Deploy on Vercel

1. Push this folder to a Git repository (GitHub, GitLab, or Bitbucket).
2. In [Vercel](https://vercel.com), import the repository and set the **Root Directory** to this project if it lives in a monorepo.
3. Framework preset: **Next.js** (auto-detected).
4. Add **Environment Variable** `NEXT_PUBLIC_SITE_URL` to your production URL.
5. Deploy. Vercel runs `npm run build` and serves the app with no extra config.

CLI alternative: install the Vercel CLI, run `vercel` from this directory, and follow the prompts.

## Contact API

`POST /api/contact` logs submissions to the server console. Replace the handler in `pages/api/contact.js` with your email provider or CRM when ready.
