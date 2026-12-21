# ThinkFrim

A Next.js 14 App Router design for ThinkFrim. Based on the client directory of ThinkFrim/thinkfrimv4 at 2e7872d5756f623dc3d1e424dcc26b649d487b4c.

## Development

Use Node.js 22 in the client directory.

```sh
npm ci
npm run dev
```

## Deployment

Run `npm run build` to generate the static site in `out/`. Serve that directory with a static web server or use `npm start` for a local preview. For Vercel, select the Next.js preset and set the root directory to `client`. Set `NEXT_PUBLIC_SITE_URL` to the full production origin before building for your own domain so social cards use that host.

## Content

- Edit `lib/data.ts` for the contact address, services and five concept projects. Keep the concept labels in the gallery, detail pages and reel until you have permission to use actual client work.
- The contact form opens a mail draft or copies the brief. The visitor attaches files and sends the message in their own mail app. There is no backend or tracking.
- Full logos and icons live in `public/brand`. Both wordmarks are outlined vectors, so the recipient does not need a font installed. The components share a single logo. Legacy asset paths in `public/images` use the new identity.
- The brief silent concept reel lives in `public/showreel.mp4`. Replace it when the selected work changes.
- Geist is self-hosted under the SIL Open Font License in `public/fonts`. The studio photography is from the original project. The red sculpture and four portfolio covers use generated imagery. Bulb is a separate vector composition.
