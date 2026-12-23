# Office Christmas Tree Website

A pure static Christmas webpage (HTML, CSS, JavaScript) with:
- **Ringing Christmas Bells** (synthesized via Web Audio API — works offline with no external MP3s)
- **Santa Claus Sleigh Animation** flying across drifting clouds with a stardust trail
- **Interactive Office Christmas Tree** arranged from top to bottom:
  1. **CEO** (Top)
  2. **Team Leads (TLs)**
  3. **Management**
  4. **Office Team Members**
- **Full Christmas Atmosphere**: falling snow, aurora night sky, glowing moon, fairy lights, gifts, and clickable holiday wish cards.

## How to Add Your Office Photos & Names

1. Place your team photos inside the `images/` folder (e.g., `images/ceo.jpg`, `images/priya.png`).
2. Open `team-data.js` and edit `companyName`, `headline`, and the `members` under `ceo`, `tl`, `management`, and `team`.
3. Set each person's `image` path (e.g., `"images/ceo.jpg"`). If left empty, a festive monogram badge is displayed automatically.

## Run Locally

Simply double-click `index.html` to open it in any browser, or run a local static server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Host Online for Free

Because this site is 100% static (no backend or build step), you can host it for free on any of these:

1. **Netlify Drop (Fastest — 30 seconds, no Git needed)**
   - Go to [app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop the entire `Christmas Web` folder.
   - You immediately get a free live `https://...netlify.app` link to share with your office!

2. **GitHub Pages**
   - Push this folder to a GitHub repository.
   - Go to **Settings → Pages → Source: Deploy from a branch (`main` / `/root`)**.
   - Share your `https://<username>.github.io/<repo>/` URL.

3. **Vercel / Cloudflare Pages**
   - Connect your repo or upload the folder directly in the dashboard (no build command needed, output directory is `.`).
