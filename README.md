# The Night We Became Us — 5 Year Anniversary Website

A romantic, responsive, interactive static website for GitHub Pages. No build tools or backend required.

## Preview locally
Open `index.html` in a browser. For the best experience, use a local server or GitHub Pages.

## Personalise it before publishing

### 1. Edit the writing
Open `index.html` and change:
- The opening paragraph and story section.
- The letter in **Chapter Five**.
- The final message and any labels/dates.
- Change `[Your name]` to your name.

Open `script.js` and edit:
- `memories`: replace the bracketed text with your five real memories.
- `quiz`: change the questions, answer choices, and `correct` answer index. The index starts at `0`.

### 2. Add your photos
Put your photos in the `assets` folder and use these exact filenames:
- `first-meeting.jpg` — college / fresher's party / early-days photo
- `photo-1.jpg`
- `photo-2.jpg`
- `photo-3.jpg`

JPG is recommended. If you use PNG or WebP, update the matching `src` in `index.html`.

### 3. Publish on GitHub Pages
1. Create a new GitHub repository (for example, `five-years-us`).
2. Upload **the contents of this folder** (`index.html`, `style.css`, `script.js`, and `assets/`) to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then Save.
6. Wait a minute or two. GitHub will show your public website URL in the Pages section.

## Notes
- Everything is static and can be hosted free on GitHub Pages.
- No form data is collected and no database is used.
- Google Fonts are loaded from Google Fonts; the page still works with fallback fonts if unavailable.
- Keep the repository public if using GitHub Pages on a free personal account.
