# Q9 Website — Front-End Design & Engineering Rules

## 1. Design Principles
- **Premium & Intentional:** Every layout, surface, spacing choice, and accent must serve a clear visual hierarchy and product purpose.
- **No Generic AI Look:**
  - Never use default purple/indigo gradients.
  - Never create repetitive, identical card grids with uniform padding and styling.
  - Never use emojis as UI icons; always use crisp vector/SVG icons (e.g., `lucide-react` or custom SVGs).
  - Never fall back to default `Inter`, `Roboto`, or `Arial` fonts.
- **Typography Pairing:** Use **one distinctive display font** for headlines/display text and **one clean body font** for prose and UI controls, with deliberate scale, weight, and tracking contrast.

## 2. Motion & Animation Rules
- **Purposeful Animation Only:** Animate only when it clarifies spatial transitions, hierarchy, or user feedback. Never animate gratuitously.
- **Timing & Easing:** Keep UI transition durations between **200ms and 600ms** using crisp **ease-out** curves or physically grounded **spring** physics (compositor-friendly properties like `transform` and `opacity`).
- **Accessibility:** Always respect `prefers-reduced-motion` (via CSS media queries and Framer Motion's `useReducedMotion` / `MotionConfig`).

## 3. Code & Architecture Rules
- **Reusable Components:** Extract shared patterns into well-typed, single-purpose reusable components under `src/components/`.
- **Data-Driven Content:** Keep all marketing copy, lists, navigation, and configuration inside typed data files (e.g., `src/content/`, `src/config/`) — never hardcode content blocks directly inside JSX.
- **Mobile-First & Responsive:** Build mobile-first and verify fluid adaptation from small mobile screens (`390px`) up to desktop (`1440px+`) without horizontal overflow.
- **Accessibility (WCAG):** Enforce meaningful `alt` text on images, visible `:focus-visible` states, proper semantic landmarks/ARIA attributes, and full keyboard navigation.

## 4. Process & Verification Rules
- **Small Steps:** Work in small, focused increments so every change is easy to review.
- **Visual Browser Verification:** Verify every UI change in a real browser at both **1440px (desktop)** and **390px (mobile)** viewports and inspect screenshots before finishing.
- **Preserve Existing Code:** Never delete existing code, components, or features without explicitly informing the user first.
- **Concise Communication:** Keep replies short, direct, and focused on outcomes.

## 5. Tool & Component Lookup Rule
- **Search Before Building:** Before building any new UI block or complex component, search the configured component MCPs (**21st.dev**, **shadcn**) if available and present **2–3 curated options** to the user for selection first.

