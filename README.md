# Portfolio

A static website: plain HTML, CSS and JavaScript, with no build step and no paid services.

- Change text, links, projects and certificates in `js/content.js`. Empty values show a "to be added" note, or nothing when `showPlaceholders` is `false`.
- `js/app.js` draws the scenes. `css/style.css` holds the layout and colours.
- `js/portrait.js` holds the photo on the first page.
- `CNAME` tells GitHub Pages the domain. Do not delete it.
- To try it on your computer, open `index.html` in a browser.

Uses [three.js](https://threejs.org) (MIT licence) and the Antonio and Albert Sans fonts (SIL Open Font License, see `fonts/`).
- After changing a file in `js/` or `css/`, change its `?v=` value in `index.html`, so visitors get the new file at once.
- `js/portrait-small.js` is the photo that phones get. Replace it together with `js/portrait.js`.
