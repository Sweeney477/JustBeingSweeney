<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## Run locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. (Optional) Set `GEMINI_API_KEY` for search.
3. Run the app:
   `npm run dev`

### Sanity Studio (CMS)

This repo includes an embedded Sanity Studio at **`/studio`** for local/admin use.

#### Project
- **Sanity projectId**: `qkvzxloa`
- **Dataset**: `production`
- **Deployment appId**: `ytgesw7yuztdldt1rqz83vhw` (auto-updates enabled)

#### First-time setup
1. Login:
   `npx sanity login`
2. Start the site:
   `npm run dev`
3. Open Studio:
   `http://localhost:3000/studio`

#### Standalone Studio (Sanity CLI dev server)
If you prefer running Studio outside the main app, this repo also supports a standalone Studio dev server at the domain root:
`npm run studio`

#### Deploy Studio (Sanity-hosted)
1. Deploy:
   `npm run studio:deploy`
2. Follow the prompt to pick a Studio hostname (you’ll get a `*.sanity.studio` URL).

Auto-updates are enabled for the Sanity-hosted Studio via `deployment.autoUpdates=true` in `sanity.cli.ts`.

#### Create content (what to publish)
- **Photography projects**: `project` documents (must have a `slug`)
- **Weekly vibe posts**: `codingProject` documents (must have a `slug`, ideally `publishedAt`)
- **Monthly photos**: `photo` documents (must have a `slug`, ideally `publishedAt`)

#### Production note
`/studio` is **blocked in production** on Vercel by default. If you want to temporarily enable it in a deployment, set:
- `VITE_ENABLE_STUDIO=true`

Recommended long-term: deploy Studio separately (Sanity-hosted or a separate protected Vercel project).
