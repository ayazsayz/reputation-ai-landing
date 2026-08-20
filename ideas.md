# RepuAI — Design Philosophy

## Three Stylistic Approaches

### 1. Crystalline Enterprise
**Theme:** Clean white canvas with deep indigo structure, electric blue accents, and glassmorphism panels that feel like frosted crystal. Inspired by Linear and Stripe's precision.
**Probability:** 0.07

### 2. Warm Intelligence
**Theme:** Soft warm whites with emerald and amber data-visualization accents, organic blob shapes, and editorial typography. Feels like a trusted advisor, not a cold SaaS tool.
**Probability:** 0.04

### 3. Luminous Depth
**Theme:** Brilliant white with layered depth — deep indigo gradients in the background, electric blue as the primary action color, emerald for success states, and warm orange for highlights. Cards float on soft shadows with glassmorphism. Motion is purposeful and alive.
**Probability:** 0.09

---

## Chosen Approach: **Luminous Depth** ✓

### Design Movement
Contemporary Enterprise SaaS — the intersection of Stripe's precision, Framer's motion language, and Intercom's warmth. Every element earns its place.

### Core Principles
1. **Depth through light** — white backgrounds are never flat; they're illuminated by soft indigo/blue glows from below
2. **Data as beauty** — charts, metrics, and dashboards are designed as hero moments, not utility widgets
3. **Motion with meaning** — every animation communicates state or hierarchy, never decoration alone
4. **Generous breathing room** — 100–140px section gaps, 24px card radii, text never fights for space

### Color Philosophy
- **Background:** Pure white (#FFFFFF) and light gray (#F8FAFC) — clean canvas
- **Deep Indigo (#312E81):** Authority, trust, depth — used for headings and gradient bases
- **Electric Blue (#2563EB):** Action, intelligence, primary CTA — the brand's pulse
- **Emerald Green (#10B981):** Success, positive reviews, growth metrics
- **Warm Orange (#F59E0B):** Highlights, warnings, human warmth — used sparingly
- **Glassmorphism:** white/10 fill + 1px white/20 border + backdrop-blur-xl — cards float

### Layout Paradigm
Asymmetric split layouts dominate: text on left, live dashboard mockup on right in the hero. Feature sections alternate between full-bleed and contained. The workflow section breaks the grid entirely with a horizontal flow diagram. No centered-only layouts.

### Signature Elements
1. **Gradient blobs** — large, blurred indigo/blue/emerald orbs in section backgrounds, always behind content
2. **Floating stat cards** — small metric cards that orbit the main dashboard mockup with subtle float animation
3. **Indigo-to-blue gradient text** — used on key headline words to signal AI intelligence

### Interaction Philosophy
Cards lift 8px on hover with shadow deepening. Buttons scale to 0.97 on press. Numbers count up on scroll entry. Sections fade-up with 60ms stagger. The page feels alive but never anxious.

### Animation
- Hero dashboard: perpetual gentle float (translateY ±8px, 4s ease-in-out infinite)
- Stat cards: staggered float at different phases (0s, 1.3s, 2.6s offsets)
- Scroll entry: fade-up from translateY(24px) opacity(0) → (0) opacity(1), 600ms ease-out
- Numbers: count-up animation triggered by IntersectionObserver
- Gradient blobs: slow drift (20s cycle, scale 1.0→1.05)
- Hover cards: transform translateY(-8px) + shadow deepening, 200ms ease-out
- CTA buttons: ripple effect on click, scale(0.97) on active

### Typography System
- **Display:** Plus Jakarta Sans 700/800 — for hero headlines and section titles
- **Body:** Inter 400/500 — for descriptions, labels, UI copy
- **Mono:** JetBrains Mono — for code snippets and metric values in dashboard
- Scale: 72px hero → 48px section title → 32px card title → 18px body → 14px label

### Brand Essence
**RepuAI** — The AI reputation engine for businesses that care about every customer. For growth-focused operators who can't afford to leave reviews to chance.
Personality: **Intelligent · Trustworthy · Proactive**

### Brand Voice
Headlines sound like a confident advisor, not a feature list. CTAs are invitations, not commands.
- "Turn every visit into a five-star story." (not "Collect more reviews")
- "Your reputation, on autopilot." (not "Automated review management")

### Wordmark & Logo
A stylized "R" monogram where the leg of the R curves into a star shape — suggesting reputation and rating in one mark. Deep indigo fill with electric blue accent on the star-leg. No text in the mark itself.

### Signature Brand Color
Electric Blue (#2563EB) — unmistakably RepuAI's action color, used on every primary CTA and key data point.

## Style Decisions
- Use `Plus Jakarta Sans` for all display text, `Inter` for body
- Glassmorphism cards: `backdrop-blur-xl bg-white/60 border border-white/30`
- Section padding: `py-28` (112px) standard, `py-36` (144px) for hero
- Card border radius: `rounded-3xl` (24px)
- Primary gradient: `from-indigo-900 via-blue-700 to-blue-500`
- Blob colors: indigo-300/30, blue-300/20, emerald-300/20
