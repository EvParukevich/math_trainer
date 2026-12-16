# Math Trainer Project

## Stack

- Vanilla HTML/CSS/JS (no frameworks)
- KaTeX for math rendering
- GitHub Pages deployment

## Critical Rules

### DO NOT rewrite entire files

- Make TARGETED edits only
- Show EXACTLY which lines to change
- Use format: "In file X, line Y, replace [old code] with [new code]"
- Never regenerate a file from scratch unless explicitly asked

### When adding new sections/formulas

- Add to existing arrays in `assets/js/data/cards.js`
- Follow the EXACT same format as existing entries
- Do NOT restructure the data format
- Do NOT rename variables or functions

### When modifying HTML

- Only change specific elements mentioned in the request
- Preserve all existing classes, IDs, and structure
- Do NOT reformat or prettify unrelated code

### Code style

- Keep existing formatting (spaces, quotes, semicolons)
- Do NOT run formatters on the entire file
- Match the style of surrounding code

## Project Structure

- `index.html` - main page
- `assets/css/style.css` - styles
- `assets/js/app.js` - application logic
- `assets/js/data/cards.js` - formula data (SECTIONS and CARDS arrays)

## How to add formulas

Each formula is an object: `{ s: "section_id", t: "Title", f: "LaTeX formula" }`

- `s` = section ID from SECTIONS array
- `t` = title (what student sees)
- `f` = formula in LaTeX syntax (use `\\frac`, `\\sqrt`, `\\cdot`, etc.)

## Testing

- Use Live Server extension in VS Code
- Check browser console for errors
- Verify KaTeX renders formulas correctly
