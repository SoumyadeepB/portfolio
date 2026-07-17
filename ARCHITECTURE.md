# Front-end architecture

## Design goals

- Keep portfolio content separate from rendering and interaction logic.
- Make feature changes local and predictable.
- Share only genuinely cross-feature code.
- Preserve accessible semantics and reduced-motion support.
- Keep the first render small through section-level code splitting.

## Ownership model

### `src/app`

Owns application composition and global boundaries. `App.jsx` decides section order and lazy-loading boundaries. `AppProviders.jsx` composes global providers and the error boundary.

### `src/features`

Each folder is a vertical slice. It may own:

- a section component;
- smaller private components;
- a `*.data.js` content model;
- feature-specific hooks and configuration.

A feature may import from `config`, `lib`, and `shared`. Features should not import another feature's private internals. Cross-feature behavior belongs in `app` or `shared`.

### `src/shared`

Contains UI, hooks, and layout used by multiple features. Shared code must not depend on feature data. Prefer direct imports over broad barrel files so dependencies stay explicit and tree-shakeable.

### `src/config` and `src/lib`

`config` is stable site-wide content and metadata. `lib` contains small framework-independent utilities, including asset paths, date formatting, class composition, and guarded browser storage.

### `src/styles`

CSS is loaded in an explicit cascade from `styles/index.css`:

1. Tailwind and design tokens;
2. base behavior and shared animation primitives;
3. layout and component families;
4. responsive rules;
5. signature experience and reduced-motion overrides.

Use semantic custom properties from `tokens.css` instead of adding raw theme colors to components. Maintain the import order when adding a new style layer.

## Adding a portfolio section

1. Create `src/features/<feature>/` with `<Feature>Section.jsx` and, when needed, `<feature>.data.js`.
2. Build it from `shared/ui` primitives such as `SectionHeader` and `Reveal`.
3. Add its anchor to `NAV_ITEMS` in `src/config/site.js`.
4. Lazy-load it in `src/app/App.jsx` and give its fallback the same section ID.
5. Add styles to the narrowest existing layer and include reduced-motion behavior for new animation.
6. Run `npm test` and `npm run build` before committing.

## Engineering conventions

- Components use PascalCase; hooks begin with `use`; content files end in `.data.js`.
- Side effects live in hooks or providers and always return cleanup where applicable.
- Browser APIs require a safe fallback or a capability check.
- Interactive controls use native elements and expose names, states, and keyboard behavior.
- Stable collections are defined outside render and frozen when they are configuration.
- The `@/` alias is available for imports that cross architectural boundaries.
