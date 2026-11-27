# Sreharshith Kampa · Personal portfolio

A one-page portfolio for an Applied Geology undergraduate at IIT Kharagpur. It uses HTML, CSS, and vanilla JavaScript. The files can be opened directly in a browser or served by GitHub Pages.

## Preview on your computer

1. Open this project folder in File Explorer.
2. Double-click `index.html`. You can also drag it into your browser.
3. After editing a file, save it and refresh the browser.

For a preview closer to the published site, open a terminal in this folder. If Python 3 is already installed on Windows, run `py -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`. Use `python -m http.server 8000 --bind 127.0.0.1` on Windows if `python` is the installed command, or `python3 -m http.server 8000 --bind 127.0.0.1` on macOS and Linux. Press `Ctrl+C` in the terminal to stop the server. HTTP preview is useful for checking theme persistence because browser storage for an HTML file opened directly can vary.

## What each file does

| File or folder | What to edit there |
| --- | --- |
| `index.html` | Text, section order, links, page title, and social-sharing details. A section has an `id` so a link such as `#education` can jump to it. |
| `css/styles.css` | Layout, colors, spacing, and mobile breakpoints. The values near the top are CSS variables that let several elements share one color or size. |
| `js/main.js` | Theme preference, mobile navigation, and scroll effects. It sets attributes that CSS reads, such as `data-theme` and `aria-expanded`. |
| `assets/images/` | Social preview image and space for your photo and project screenshots. |
| `assets/icons/favicon.png` | The SK icon in the browser tab. |
| `assets/documents/` | Space for a public résumé PDF. `.gitkeep` retains the folder until you add a file. |
| `.gitignore` | Tells Git which local clutter to skip. |
| `.nojekyll` | Lets GitHub Pages serve the files directly. |
| `LICENSE` | The repository's existing MIT License. |

The theme starts with your device setting. The theme button saves an explicit choice in `localStorage`, a small key-value store in each browser. If storage is blocked, the button still switches the theme for the current visit. On small screens, JavaScript toggles `aria-expanded` so assistive technology can tell whether the menu is open. Without JavaScript, the links stay visible. Scroll effects respect the device’s reduced-motion preference.

## Make your own updates

### Bio, skills, coursework, and dates

Search `index.html` for the heading you want to edit. Skills are grouped by category. Edit or remove individual `<li>` items after reviewing the candidate list. Each coursework row pairs a course title with its code. When changing a date inside `<time>`, update the visible date and its `datetime` value, such as `2028-04`. Update both the hero headline and the first About paragraph if your academic year changes.

### Profile photo and social preview

The hero uses `assets/images/profile.jpg`, a 400 × 400 pixel square photograph. To update it, save the new image in `assets/images/` and find the `<img>` inside the `hero-portrait` figure in `index.html`.

Change `src` to the new path and set `width` and `height` to the actual image dimensions. The frame uses a square crop. Preview it at phone and desktop widths, and adjust `object-position` in the `.hero-portrait img` rule if the crop needs repositioning.

`assets/images/social-preview.png` is the image used when someone shares the site URL. If you replace it with a different size or filename, update the `og:image`, `og:image:width`, `og:image:height`, and `og:image:alt` values in the page head.

### Projects, certifications, and achievements

Near the bottom of `index.html`, find `<template id="future-sections">`. A template stores sample HTML structure without displaying it or adding it to the page’s navigation. Follow these steps once you have real content.

1. Copy the full `<section>` you want to use and paste it after `</template>`, before Contact. Keep each live section ID unique.
2. Replace the comments inside the first `<article>` with an actual entry. Duplicate the article for each additional entry. Remove empty fields for optional items you do not have.
3. For a project screenshot, place the file in `assets/images/` and add an `<img>` with descriptive `alt` text, its actual `width` and `height`, and `loading="lazy"`. Use working links for the project repository and live demo when available.
4. Add a link in the header’s navigation list if you want that section listed there. For Projects, use `<li><a href="#projects">Projects</a></li>`.

### Résumé

Put your public résumé at `assets/documents/sreharshith-kampa-resume.pdf`. Copy the Résumé section out of the template, then add this link inside the section and in `.hero-actions` if you want a hero button. Change the filename in both links if needed.

```html
<a class="button" href="assets/documents/sreharshith-kampa-resume.pdf" download>Download résumé (PDF)</a>
```

Open the link in your local preview to verify it downloads the intended PDF.

## Check and debug changes

- Open your browser’s developer tools with `F12`. Use device mode to check widths such as 320, 768, and 1440 pixels. Resize the window around layout changes and look for horizontal scrolling.
- Use `Tab` and `Shift+Tab` to move through the links. At mobile widths, open the menu with `Enter`, try `Escape` to close it, and test a link from the open menu.
- Switch the theme, reload, and verify that the same theme returns. Test in a private window to see the device default with no saved choice.
- If something looks wrong, check the Console for errors and the Network panel for missing files. Check that each path matches the filename, including upper- and lowercase letters.
- Make a small change, such as editing `--accent` in `styles.css`, then refresh and use the browser’s Elements panel to see which styles changed.

## Publish with GitHub Pages

Publish when you are ready for the site to be public. Review the candidate skills, email address, photo, and résumé first. GitHub Pages is available on GitHub Free for public repositories.

1. Run `git status --short` to see changed and new files. `git diff` shows changes to files Git already tracks. Open new files in your editor to review them.
2. Select the files you reviewed with `git add`. For the first portfolio release, run `git add -- .gitignore .nojekyll index.html css/styles.css js/main.js assets/icons/favicon.png assets/images/profile.jpg assets/images/social-preview.png assets/images/.gitkeep assets/documents/.gitkeep README.md`. Review the selection with `git diff --cached --stat`, `git diff --cached --check`, and `git diff --cached`.
3. Run `git -c user.email=sreharshith.pvt@gmail.com commit -m "Build personal portfolio website"` to record a local version. The email override applies only to this command and uses the public contact address in the commit metadata. When you are ready to publish, run `git push origin main`. If Pages already publishes from `main`, this push can update the live site.
4. On GitHub, open `sreharshith-kampa/sreharshith-kampa.github.io` and go to **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/ (root)**, then select **Save**.
6. Once GitHub shows a successful deployment, open `https://sreharshith-kampa.github.io/` and check that the page, links, theme, and favicon load. If you see a 404, check the Pages branch and folder, confirm that `index.html` is at the repository root, and look for deployment errors in the **Actions** tab.

Once Pages is configured, future pushes to the publishing branch can update the live site. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
