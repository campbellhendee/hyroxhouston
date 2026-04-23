# HYROX Houston

Waitlist landing page. If 1,000 signups, gym gets built.

## Stack
- Static HTML/CSS/JS (no build step)
- Netlify Forms for waitlist (no backend needed)
- Netlify for hosting (free tier fine)

## Local preview
```bash
cd ~/hyroxhouston
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to Netlify

1. Push this repo to GitHub
2. Go to app.netlify.com → Add new site → Import from GitHub → pick this repo
3. Build command: (leave empty)  ·  Publish directory: `.`
4. Deploy
5. Custom domain: Site settings → Domain management → Add `hyroxhouston.com`, follow DNS instructions
6. Forms tab will start collecting submissions automatically (look for `form-name=waitlist`)

## Live counter setup (do this after first deploy)

The counter on the homepage reads real submission counts from Netlify's API. To enable it:

1. In Netlify: Site settings → find the **Site ID** (looks like `abc123-def456-...`)
2. Edit `index.html` — add right before `<script src="script.js">`:
   ```html
   <script>window.NETLIFY_SITE_ID = 'YOUR-SITE-ID-HERE';</script>
   ```
3. Commit & push. Counter goes live.

Until then, counter shows `0 / 1,000` — form still works and collects emails.

## View signups
Netlify dashboard → Forms → `waitlist` → export as CSV anytime.

Optional: Site settings → Forms → Notifications → add email alert on new submission so your dad gets pinged on every signup.

## Seed the counter
If you want to start the counter higher than zero (friends/family presignups that happened offline), edit `BASELINE` in `script.js`.
