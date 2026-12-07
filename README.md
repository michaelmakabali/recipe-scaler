# Recipe Scaler

Scales a recipe's ingredient amounts up or down from a base of 4 servings.

## Running it

This project uses ES modules, so it must be served over HTTP — opening
`index.html` directly will not work.

```
npx serve
```

Then open http://localhost:3000

## Project structure

- `src/calc.js` — scaling arithmetic; validates its inputs
- `src/formatting.js` — turns numbers and ingredients into display text
- `src/recipes.js` — the base recipe data
- `src/main.js` — entry point; the only file that touches the DOM

## Scripts

- `npm run lint` — check for likely bugs
- `npm run format` — reformat all files with Prettier

## Additional Line
