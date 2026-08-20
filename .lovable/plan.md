# Build Plan: Amr Khaled Portfolio

## Goal
Create a production-ready, fully responsive personal portfolio website with a dark tech theme and emerald accents, smooth scrolling, and modern hover effects.

## Sections
1. **Hero** — Name, headline, circular photo placeholder, "Hire Me" and "Let's Connect" CTAs.
2. **About Me** — Passion paragraph.
3. **Education** — 3rd-year, Zagazig University, Excellent.
4. **Skills** — Grouped cards: Web & Software, Hardware & Systems, Programming.
5. **Projects** — Three cards with GitHub icons linking to repos.
6. **Contact** — Form (Name, Email, Message) + clickable email, LinkedIn, GitHub icons.

## Design System
- Dark background (`#0a0a0a` / `#0f1117`) with emerald accent (`#10b981`).
- Semantic tokens in `src/styles.css` for background, foreground, primary, muted, border, etc.
- Tailwind v4 utilities via `@theme inline`.
- Smooth scrolling via `scroll-behavior: smooth` on `html`.
- Subtle hover effects: scale, glow, border color transitions, gradient shifts.
- No resume/CV section.

## Implementation
- Update `src/styles.css` with custom dark emerald theme tokens.
- Rewrite `src/routes/index.tsx` with the full single-page portfolio layout.
- Add `head()` metadata for SEO (title, description, og, twitter).
- Use Lucide icons for GitHub, LinkedIn, Mail, and skill decorations.
- Use shadcn Button and Input where appropriate; ensure client-side form validation.
- Generate a circular profile image placeholder if needed, or use a styled `div` placeholder.

## Verification
- Check build output for errors.
- Verify responsive layout in the preview.
