# Paysum UI

Open-source interface for [Paysum](https://paysum.io). The same buttons, cards, and numbers used on checkout, store themes, and the dashboard. Each component is available in Svelte and React.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Use a component

Start with a Tailwind CSS 4 project and copy the `:root` and `@theme inline` tokens from `src/app.css` into your stylesheet.

For Svelte 5, install `clsx` and `tailwind-merge`. Keep `src/lib/utils.ts` one directory above the component. Copy the following files from `src/lib/components` together.

| Component | Files | Additional package |
|---|---|---|
| Button | `button.svelte`, `button-variants.ts`, `sizing.ts` | `class-variance-authority` |
| Input | `input.svelte`, `sizing.ts` | None |
| Card | `card.svelte` | None |
| Badge | `badge.svelte`, `badge-variants.ts` | `class-variance-authority` |
| Stat | `stat.svelte` | `@lucide/svelte` |

For React, copy the component from `registry/react` and keep `registry/react/utils.ts` beside the TSX file so `./utils` resolves. The React helper has no external dependencies. Stat works on its own.

MIT licensed.
