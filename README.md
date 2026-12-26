# nvarma77.github.io

Personal site and blog, built with Jekyll on GitHub Pages. Layouts and styles are custom.

- Projects: `_data/projects.yml` and `_data/earlier.yml`
- Experience: `_data/experience.yml`
- Styles: `assets/css/site.css`
- Fonts: Bricolage Grotesque and IBM Plex, self-hosted, SIL Open Font License

## Publish it (about 5 minutes)

1. On GitHub, create a **new public repository named exactly `NVarma77.github.io`** (no README, no license).
2. From this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial site and FP8 LoRA post"
   git branch -M main
   git remote add origin https://github.com/NVarma77/NVarma77.github.io.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: "Deploy from a branch" → Branch: `main` / `(root)` → Save.**
4. Wait 1–2 minutes, then open **https://nvarma77.github.io**.

## Preview locally (optional)

```bash
bundle install
bundle exec jekyll serve
# open http://localhost:4000
```

## Add a new post

Create `_posts/YYYY-MM-DD-short-title.md` with this header, then write in Markdown:

```markdown
---
layout: post
title: "Your title"
date: YYYY-MM-DD
description: "One-sentence summary shown in previews."
---
```

Push to `main` and the site rebuilds automatically.
