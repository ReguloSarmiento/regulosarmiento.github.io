# Regulo Sarmiento Portfolio

Static portfolio for GitHub Pages. No build step or third-party runtime dependency is required.

## Structure

- `index.html` - Home
- `resume.html` - work history and skills
- `projects/` - project index and case studies
- `contact.html` - contact and availability
- `css/tokens.css` - design tokens
- `css/base.css` - reset and typography
- `css/components.css` - shared components
- `css/pages.css` - page layouts
- `js/theme.js` - light/dark theme persistence
- `js/nav.js` - mobile navigation
- `js/reveal.js` - reveal motion
- `js/copy-email.js` - isolated email placeholder and copy behavior
- `js/lightbox.js` - screenshot lightbox

## Email address

The email address is defined once in `js/copy-email.js`:

```js
export const EMAIL = 'regulo.sarmiento@gmail.com';
```

Update that constant if the address changes.

## Local preview

```sh
python3 -m http.server 3001
```

Open `http://localhost:3001`.

## Deploy

Push the redesign branch and merge to `main`. GitHub Pages serves the repository root. No build artifacts are required.
