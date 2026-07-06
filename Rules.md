# Project Coding Rules (Rules)

## 1. Standards
- Use TypeScript for all scripts.
- Prefer Functional Components with Hooks.
- Do not import external component libraries unless necessary (use pure React state and DOM APIs for micro-interactions like 3D tilt).
- Styling must use CSS variables defined in `:root` inside `index.css`.
- Keep component files modular and clean. Each component should reside in `src/components/`.

## 2. Constraints
- Avoid introducing any CSS frameworks (such as Tailwind) unless specifically requested by the user, to ensure styling matches the exact premium look and feel of the original design template.
- Ensure all interactive elements have readable accessibility tags and keyboard navigation compatibility.
