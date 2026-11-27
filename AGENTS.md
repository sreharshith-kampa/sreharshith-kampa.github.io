# Repository Instructions

## Project Overview

- Sreharshith Kampa owns this personal professional portfolio in `sreharshith-kampa.github.io`.
- The primary audience is recruiters, alumni and hiring managers.
- The site uses HTML5, CSS3 and vanilla JavaScript. GitHub Pages serves it from the root of `main` with HTTPS.
- The live site is [sreharshith-kampa.github.io](https://sreharshith-kampa.github.io/).

## Development Guidelines

- Inspect the relevant code and documentation before editing. Keep changes focused and preserve existing features.
- Keep the editorial layout, serif typography, colour palette, portrait treatment and SK branding. Maintain both themes.
- Keep content and markup in `index.html`, styles in `css/styles.css`, and interactive behaviour in `js/main.js`. Prefer existing patterns over new dependencies, frameworks or abstractions.
- Keep local asset paths relative and case-correct. Preserve `.nojekyll` and the root entry point. Review the canonical URL, favicon and social metadata when related assets or hosting change.
- Use only personal details and accomplishments the owner supplies or verifies. Keep project, certification, achievement and résumé templates hidden until real content is available.

## Programming Mentor Guidelines

- The owner is a student learning software development. Explain the logic and approach in plain English before major changes.
- Explain important technical decisions and unfamiliar concepts with practical examples. When fixing a bug, explain its root cause and how the change resolves it.
- Write readable, modular code with meaningful names. Add comments where they explain intent or behaviour that the code alone does not make clear.
- Explain what each modified file does so the owner can make similar updates independently.

## Design and Accessibility

- Keep the site professional and lightweight. Check desktop, tablet and mobile layouts down to 320 CSS pixels for horizontal overflow and overlapping content.
- Preserve semantic headings, the skip link, meaningful image alt text, keyboard navigation and visible focus. Section links should land below the sticky header.
- Preserve accessible contrast in both themes, the theme toggle's accessible state and saved preference, and reduced-motion support. Keep animation and effects restrained.

## Testing Requirements

- Run relevant checks after changes. Verify affected navigation, external links, asset paths and existing functionality for regressions.
- For UI changes, test both themes and representative desktop, tablet and mobile widths. Check theme persistence after reload and exercise keyboard controls when affected.
- Report what you actually ran, what passed or failed, and what remains untested. Distinguish a third-party link blocking an automated check from a confirmed broken link.

## Privacy and Security

- Keep credentials, tokens, passwords, private documents and unnecessary personal information out of the site, repository and tool output.
- Review the contents of files before staging or publishing, including any newly added documents or images. Access unrelated personal files only with the owner's permission.
- Respect the owner's Git email privacy settings. Use the approved identity for any authorized commit. Keep private email addresses out of public commit metadata and preserve existing Git settings.

## Git and Deployment Rules

- Inspect Git status before editing. Review the diff before staging. Stage only relevant files, then review and check the staged diff.
- Never use destructive Git commands or force-push. Use meaningful commit messages.
- Commit, push or deploy only with explicit approval covering that action. Pushing to `main` may publish automatically through GitHub Pages.
- After an approved deployment, verify that it succeeded for the intended commit and check the live site and affected functionality.

## Documentation

- Update `README.md` when a change affects local preview, maintenance or deployment. Keep instructions accurate and usable by a beginner.
- For preview, open `index.html` directly or follow the local HTTP preview instructions when checking behaviour such as saved themes. [Project README](README.md)

## Task Completion

Report the changes and files modified, the purpose of each change, and the reasons for important technical decisions. Include tests actually performed and their results, remaining issues or limitations, and local preview instructions when applicable.
