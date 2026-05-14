# Futurecode.si

## Local preview

Run npm commands from the project folder that contains this repository's `package.json`. Do **not** run them from your home folder (`~`), because npm will look for `/Users/patrik/package.json` and fail with `ENOENT`.

### 1. Find the project folder

If you are not sure where the project was cloned/downloaded, run this from your home folder:

```bash
find ~ -name package.json -not -path "*/node_modules/*" 2>/dev/null
```

Look for the result that belongs to this project, for example a path ending like one of these:

```text
/Users/patrik/Downloads/futurecode-si/package.json
/Users/patrik/Desktop/futurecode-si/package.json
/Users/patrik/racketrent/package.json
```

Then `cd` into the folder **without** `/package.json` at the end. Examples:

```bash
cd /Users/patrik/Downloads/futurecode-si
```

or, if your project is actually in `racketrent`:

```bash
cd /Users/patrik/racketrent
```

Confirm you are in the correct folder:

```bash
pwd
ls package.json
```

`ls package.json` should print `package.json`. If it says the file does not exist, you are still in the wrong folder.

### 2. Start the local website

In the project folder, run:

```bash
npm install
npm run preview
```

Keep this terminal open. When the server is ready, it will show a local URL such as:

```text
http://localhost:3000
```

### 3. Open the preview

Open the English preview in your web browser, not as a terminal command:

```text
http://localhost:3000/en
```

On macOS you can also open it from a second terminal with:

```bash
open http://localhost:3000/en
```

### 4. Optional screenshot

The Playwright screenshot command only works while the Next.js dev server is still running. If you see `ERR_CONNECTION_REFUSED at http://localhost:3000/en`, it means nothing is listening on port `3000` yet, or the dev server was stopped.

To generate a full-page preview screenshot, keep `npm run preview` running and run this in a second terminal from the same project folder:

```bash
npm run preview:screenshot
```

The screenshot will be saved as:

```text
futurecode-preview-full-en.png
```

## Production build check

```bash
npm run build
```
