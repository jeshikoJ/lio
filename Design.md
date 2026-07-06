# Design Guidelines (Design)

## 1. Style Direction
- **Theme**: Cyberpunk / Sleek Dark Mode
- **Aesthetic**: Minimal borders, vibrant glows, high-contrast typography, and smooth transitions.

## 2. Color Palette
- `--bg-primary`: `#080808`
- `--bg-secondary`: `#0D0D0D`
- `--bg-tertiary`: `#111111`
- `--card-bg`: `#171717`
- `--card-bg-hover`: `#1C1C1C`
- `--text-primary`: `#FFFFFF`
- `--text-secondary`: `#BFBFBF`
- `--text-muted`: `#8C8C8C`
- `--accent`: `#7B61FF` (Neon Purple)
- `--accent-hover`: `#9B7DFF`
- `--border`: `rgba(255, 255, 255, 0.08)`
- `--glow`: `rgba(123, 97, 255, 0.25)`

## 3. Typography
- **Headings**: `'Bebas Neue', sans-serif` (uppercase, letter-spacing `-2px`, heavy font-weight)
- **Body & Subtitles**: `'Inter', sans-serif`

## 4. Visual Effects & Animations
- **Shimmer Effect**: Shimmering background mask on project image cards.
- **Mouse Tilt Effect**: Smooth 3D tilt transformation of cards on hover.
- **Entrance Animations**: SlideUp and FadeIn animations on scroll using Intersection Observer.
- **Scrollbar**: Custom color scrollbar (`--accent` thumb, `--bg-secondary` track).
