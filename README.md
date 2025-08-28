## Rich Text Viewer

A modern rich text editor with live preview built using Vite + React and React-Quill.

### Features
- WYSIWYG editor: headings, bold, italic, underline, lists, links, blockquote, code, colors, alignment.
- Live Preview: sanitized with DOMPurify.
- Insert Quote: fetches from `https://api.quotable.io/random` and inserts at the cursor; falls back to local quotes if offline.
- Responsive UI: full-width layout, gradient background, rounded buttons with hover.
- Persistence: autosaves draft to `localStorage` and restores on reload.
- Dark Mode: toggle for editor and preview.
- Counters: live word/character count.
- Reusable UI: `Button`, `Section` components for consistency.

### Tech Stack
- React 18 + Vite
- React-Quill (Quill 1.x)
- DOMPurify
- HTML5, CSS3

### Getting Started (Local)
```bash
npm install
npm start   # or: npm run dev
```
Open the local URL shown by Vite (e.g., `http://localhost:5173`).

### Available Scripts
- `npm start` / `npm run dev`: start the dev server
- `npm run build`: build for production to `dist`
- `npm run preview`: preview the production build

### Project Structure
```
src/
  components/
    Counter.jsx
    DarkModeToggle.jsx
    Editor.jsx
    Preview.jsx
    QuoteButton.jsx
    ui/
      Button.jsx
      Section.jsx
  styles/
    globals.css
    theme.css
  utils/
    storage.js
  App.jsx
  main.jsx
```

### Customization
- Toolbar: adjust `editorModules` in `src/App.jsx` to add/remove Quill tools.
- Theme: tweak CSS variables in `styles/globals.css` and dark mode values in `styles/theme.css`.
- Layout: `.app-container` is full width; adjust padding/gaps in `globals.css`.

### Deployment

#### Vercel
1. Push to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel, Import Project → select repo.
3. Framework Preset: Vite.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Deploy.

#### Netlify
1. New site from Git → select repo.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Deploy.

### Troubleshooting
- Quote API errors: the app falls back to local quotes if the API is unreachable.
- Dropdowns not visible: toolbar expands when a dropdown opens; styles ensure visibility with white background.
- Background/overflow: gradient is forced across `html`/`body`; content is boxed with `border-box` and media are constrained to container width.

### License
MIT

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
