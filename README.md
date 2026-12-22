# Attic Daily Checklist

A small shared checklist for the day's picks: in the morning, paste the item
numbers; through the day, anyone can check items off; everyone who opens the
page sees the same list. At the end of the day, "Start a new day" archives it
(the last 14 days are kept under "Past days").

The list itself is stored on your Netlify site with Netlify Blobs, through one
small function. There is no database, no account system, and nothing to pay
for. Anyone who has the site's address can see and edit the list, so share the
address only with your people.

## Files

- `index.html` — the checklist page itself
- `netlify/functions/checklist.mjs` — reads and writes the shared list
- `netlify.toml` — maps `/api/checklist` to the function
- `package.json` — declares the `@netlify/blobs` dependency

## Deploying to Netlify (nothing to install)

Everything happens in the browser, so it works on a locked-down work PC.

1. Unzip this folder somewhere (the work PC's unzip is fine; only installs
   are blocked, not websites).
2. On github.com, sign in (a free account works) and create a new repository.
   Public is fine: there are no secrets in the code, the checklist data lives
   in Netlify Blobs, not in the repo.
3. In the new repo, choose "Upload files" (under "Add file") and drag the
   contents of this folder in: `index.html`, `netlify.toml`,
   `package.json`, `README.md`, and the `netlify` folder with
   `netlify/functions/checklist.mjs` inside it. Dragging the folder itself
   keeps the structure. Commit the upload.
4. On app.netlify.com, choose "Add new site" → "Import an existing project"
   → "Deploy with GitHub", allow access, and pick the repository you just
   made. Accept the defaults and deploy.

Netlify reads `netlify.toml` and `package.json` on its own, so no settings
need typing. When it finishes, the checklist is live at the site's address
(for example `https://your-site.netlify.app`), and everyone opens that same
address.

To update later, change the files and upload again on GitHub's "Add file" →
"Upload files" page; Netlify redeploys by itself each time the repo changes.

### Command-line alternative

If you ever want it, the same folder deploys with:

```bash
npm install
npx netlify-cli deploy --prod
```

## Adding it to the Attic app later

The whole checklist is one self-contained block: the markup inside
`<div class="wrap">` and the script at the bottom of `index.html`. To have it
at the bottom of the Attic app instead, paste that block into the Attic app's
page and point `API` at the same `/api/checklist` address, provided the Attic
app is hosted on the same Netlify site. The function and storage stay exactly
as they are here.
