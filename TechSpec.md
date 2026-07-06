# Technical Specification (TechSpec)

## 1. Stack Choices
- **Frontend Framework**: React 18+ (initialized via Vite)
- **Programming Language**: TypeScript
- **Styling**: Vanilla CSS (based on custom variables, keyframes, transitions, and media queries inside the original `premium-portfolio.html`)
- **Routing**: Single-page navigation via custom state and anchor links (no React Router required)
- **Asset Loader**: Vite native asset handling (`import profileImg from './assets/jeshiko_1.jpeg'`)

## 2. Component Structure
- `src/main.tsx` - Application entry point.
- `src/App.tsx` - Main layout controller. Holds state for navigation active section, dark-mode styling, and mobile menu status.
- `src/index.css` - Global styles, CSS custom properties, scroll behaviors, animations, and typography imports.
- `src/components/`
  - `Navbar.tsx` - Header navigation.
  - `Hero.tsx` - Splash screen section with scroll-to-contact indicator.
  - `About.tsx` - Personal details section.
  - `Services.tsx` - Skill services with mouse 3D tilt effects.
  - `Skills.tsx` - Active list of skill chips.
  - `Projects.tsx` - Grid of projects with alternating visual direction.
  - `Experience.tsx` - Intern history & certificates list.
  - `Contact.tsx` - Social links and details.
  - `Footer.tsx` - Copyright statement.

## 3. Data Schema & State Management
- Simple component-level local states.
- **Scroll State**: tracks scroll position to add/remove classes on `Navbar`.
- **Active Section State**: uses Intersection Observer to highlight the active navbar link.
- **Mobile Menu State**: toggles boolean for responsive dropdown.
- **3D Card State**: handles mouse event coords (x, y) relative to bounding rectangle to compute rotation angles.

## 4. Hosting & Deployment
- Built static bundle via `npm run build`
- Deployable to **Vercel** or **Netlify** for hosting.
- Local host using `npm run dev` (Vite dev server).
