# Portfolio

A system-style personal portfolio built with Next.js. All portfolio content lives in `content/sections.ts`; the site does not depend on a database or runtime content API.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add or edit content

Open `content/sections.ts`.

### Add a card

1. Find the section where the card belongs.
2. Copy one of the commented templates at the top of the file.
3. Paste it inside that section's `cards: [ ... ]` array.
4. Change the title and other fields.
5. Save, commit, and push.

Example:

```ts
{
  type: "project",
  title: "SecureLocal Drive",
  subtitle: "Encrypted local storage",
  description: "An offline-first encrypted file vault.",
  points: ["Client-side encryption", "Local metadata database"],
  tags: ["python", "fastapi", "security"],
  links: [
    { label: "GitHub", url: "https://github.com/username/repository" },
    { label: "Live", url: "https://example.com" }
  ],
  image: "/images/securelocal-drive.webp",
},
```

### Add a section

Copy a section object and change its `slug`, `name`, and `cards`. Use a unique URL-safe slug. A section with slug `projects` is available at `/projects`.

### Images and audio

- Local files: place them in `public/images/` or `public/audio/`, then use `/images/file.webp` or `/audio/file.mp3`.
- Remote files: use a publicly accessible direct URL in `image` or `audio`.
- Prefer compressed WebP/AVIF images sized close to their display dimensions.
- Remote hosts may block hotlinking or change URLs; local files are more reliable.

### Supported card fields

| Field | Required | Purpose |
| --- | --- | --- |
| `type` | Yes | `"project"` or `"painting"` |
| `title` | Yes | Card title |
| `subtitle` | No | Secondary title |
| `description` | No | Description |
| `points` | No | Short bullet points |
| `tags` | No | Filter/search tags |
| `links` | No | Array of `{ label, url }` links |
| `image` | No | Local path or public image URL |
| `audio` | No | Local path or public audio URL |
| `audioLength` | No | Displayed duration |

Array order controls sidebar and card order. Do not add IDs or order numbers; they are generated automatically.

## Deployment

Connect this GitHub repository to Vercel and set `main` as the production branch. After Git integration is connected, every push to `main` triggers a production deployment. Other branches can create preview deployments.

You can also edit `content/sections.ts` directly on GitHub using the pencil icon and commit the change. Vercel then rebuilds and publishes the updated site.

The GitHub Pages workflow is disabled because Vercel is the intended deployment target.

## Project commands

```bash
npm run dev
npm run lint
npm run build
```

`node_modules/` and `.next/` are generated local build directories. They are ignored by Git and are not part of the deployed source repository.
