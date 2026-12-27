# sames007.github.io

Static GitHub Pages portfolio for Saim Sameer, an entry-level software developer from Farmingdale State College.

## Contents

- `index.html` is the home page with a short intro and selected projects.
- `projects.html` lists every project with search and filter buttons.
- `skills.html` groups languages, frameworks, and tools, and shows which projects use them.
- `contact.html` has email, GitHub, and LinkedIn links.
- `style.css` contains the responsive layout and visual styling.
- `script.js` runs the project search and filters.
- `favicon.svg` is the browser tab icon.
- `404.html` is shown by GitHub Pages for missing pages. It uses root paths (`/style.css`) so it works at any URL depth.
- `robots.txt` and `sitemap.xml` help search engines find every page. Update `lastmod` in the sitemap when a page changes.
- `image/profile.jpg` is the profile photo, also used for link previews.
- `image/projects/` holds one 960x600 WebP screenshot per project card, taken from each project's README. Escape 4 Now also has three 480x300 mode thumbnails.

## Local Preview

Open `index.html` in a browser. No build step or package installation is required.

## Maintenance Notes

- Keep external links using `target="_blank"` paired with `rel="noopener noreferrer"`.
- Keep the page dependency-free unless a new feature clearly needs a library.
- Keep the skills language honest: Java is the strongest foundation, while other languages and frameworks are familiar through projects.
- Update the project cards when featured repositories or live demo URLs change.
- Bump the `?v=` number on `style.css` in every page after changing styles, so browsers load the new version.

## Public downloads

- Saim-Sameer-Resume.pdf is the public, one-page résumé linked from Home and Contact. Keep application copies with phone numbers and street addresses outside this repository.
- The media directory contains silent H.264 walkthroughs adapted from the MazeMind, TaskManagerApp and Elevator Simulation project GIFs. Each Java card links directly to an MP4. With JavaScript enabled a shared dialog plays the video and displays a text description.
- Keep engineering notes, durations and video descriptions in projects.html in sync with the source projects. Update the script version in projects.html when the search or player code changes.
