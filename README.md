# gift — cyber (rara.net)

Y2K portal-style birthday site. Static: upload the folder to Vercel / GitHub Pages / Netlify.

## Edit
Everything personal is in `gift.js`: names, date, profile, ticker, letter posts, albums, guestbook.
Photos go in `photos/` (webp/jpg, ~1200px wide).

## Guestbook (friends sign before the gift is given)
1. Put your email in `collectEmail` in `gift.js`, deploy.
2. Send friends the link with `?sign` at the end, e.g. `https://your-site.vercel.app/?sign`.
   They get a sign form; wishes arrive in your inbox (FormSubmit). The first one sends an
   activation email — click it once, then resend that first wish yourself.
3. Copy each wish into `guestbook: [...]` in `gift.js`, redeploy.
4. Give the birthday person the plain link (no `?sign`). The form is hidden for them.
