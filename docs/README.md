# The Manushy Works: Website

A plain HTML, CSS and JavaScript website for The Manushy Works, a stationery and gift shop in Dwarka Sector 6, New Delhi. It has no build step and no dependencies.

## Files

```
index.html      Home
shop.html       Shop
projects.html   Custom projects
pricing.html    Pricing
reviews.html    Reviews
faq.html        FAQ
styles.css      All styles
script.js       All interactions
images/         All photos
.nojekyll       Tells GitHub Pages to serve the files exactly as they are
```

All links use relative paths, so the site works from any GitHub Pages address.

## Option A: a new repository with just the website (easiest)

1. Create a new **public** repository on GitHub, for example `manushy-works`.
2. Click **Add file → Upload files** and drag in **everything inside this folder**, including the `images` folder. `index.html` must be at the top level of the repository, not inside another folder.
3. Click **Commit changes**.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**, **Branch** to **main** and the folder to **/ (root)**. Click **Save**.
6. After a minute or two the site will be live at `https://YOUR-USERNAME.github.io/manushy-works/`.

> `.nojekyll` is a hidden file, so some computers don't show it. If it doesn't get uploaded, click **Add file → Create new file**, name it `.nojekyll`, leave it empty and commit it.

## Option B: keep the site in a `docs` folder

If these files are in a `docs/` folder of a larger repository, follow the same steps but choose the **/docs** folder in step 5 instead of **/ (root)**.

## Previewing on your computer

Double-click `index.html` to open it in your browser.

## Changing the phone number

Search all six `.html` files for `9899789506` and replace it.
