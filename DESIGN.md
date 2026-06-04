# KAIROS Design System

## Direction
Glassmorphic Neumorphism sleep sanctuary. Premium, mysterious, calming. Dark base with circadian palette transitioning from deep indigo (night/sleep) to warm amber (dawn/wake). Organic wave animations with binaural frequency pulsing. Progressive Disclosure UI: Sanctuary (minimal orb) swipe-up to Terminal (bento dashboard).

## Palette
| Token | OKLCH | Purpose |
|-------|-------|---------|
| **Background** | 0.08 0 0 | Deep night, minimal distraction |
| **Card** | 0.12 0 0 | Layered glass surfaces |
| **Primary** | 0.45 0.12 260 | Sleep state indicator (indigo) |
| **Secondary** | 0.58 0.15 250 | Secondary sleep UI (purple) |
| **Accent** | 0.72 0.18 70 | Wake trigger, readiness score (amber) |
| **Indigo Sleep** | 0.35 0.14 260 | Deep sleep indicators, glow |
| **Amber Wake** | 0.72 0.18 70 | Wake sequence, active states |
| **Midnight Deep** | 0.20 0.10 245 | Deep sleep stage band |
| **Purple REM** | 0.38 0.20 295 | REM sleep indicator |

## Typography
- **Display**: General Sans (geometric, modern, headlines)
- **Body**: DM Sans (clean, approachable, narrative)
- **Mono**: Geist Mono (data display, readiness score, frequency readouts)

## Spacing & Radius
- Base radius: 1rem (16px). Glassmorphic cards use rounded-lg.
- Density: spacious (8/12/16/24px scale). Terminal bento grid: 280px min-width, 16px gap.

## Structural Zones
| Zone | Treatment | Purpose |
|------|-----------|---------|
| Sanctuary | Full-screen `sanctuary-orb-container` | Centered fluid orb, minimal chrome |
| Terminal | `.terminal-grid` bento layout | Swipe-up dashboard with card stack |
| Hypnogram | `.hypnogram-card` with SVG spline | Sleep stage curve, color bands, 1.5 Hz throb |
| Readiness | `.readiness-ring` arc + score + narrative | Cognitive readiness (0–100), peak focus window |
| Header | `.glass-card` gradient border | Sleep stage title, frequency display |

## Components
- **Fluid Orb**: `.fluid-orb` glassmorphic sphere, 200×200px, indigo glow, reactive pulsing
- **Glass Cards**: `bg-card/60 backdrop-blur-md border-glass-border/30`
- **Sleep Bands**: `.stage-band-*` (awake/light/deep/rem) with left border + light fill
- **Readiness Ring**: Conic gradient progress, inner center score display

## Motion & Animation
- **Ghost Breath**: `.ghost-breath` — 1.5 Hz pulse (667ms) on 60s inactivity, dims active animations
- **Hypnogram Throb**: `.hypnogram-throb-deep` — 1.5 Hz glow pulse on deep sleep zones
- **Orb Fluid**: `.fluid-orb` with `animate-orb-fluid` — responsive, reactive distortion
- **Transitions**: Framer Motion fade + scale (0.3s cubic-bezier(0.4, 0, 0.2, 1))

## Progressive Disclosure States
**Sanctuary (State 1)**: Full-screen dark base, single centered orb, no controls visible, breathing silence
**Terminal (State 2)**: Swipe-up gesture reveals bento grid (Hypnogram, Readiness, Settings, Soundscape), glass cards stack, Ghost Breath active during inactivity

## Visual Craft
- Layered glass with backdrop blur (no flat surfaces).
- Soft glows at indigo (sleep) and amber (wake) phases (32px blur, low opacity).
- Ghost Breath replaces active animations after 60s inactivity to preserve battery.
- Hypnogram SVG spline throbs at 1.5 Hz in deep sleep zones with warm indigo-to-violet glow.
- Cognitive Readiness displays large monospace score, narrative peak focus window, conic arc ring.
- Dark base eliminates eye strain; circadian gradient (indigo → violet → amber).

## Differentiation
Progressive Disclosure creates two-state UI: aggressive minimalism (Sanctuary) vs. data-rich dashboard (Terminal). 1.5 Hz circadian rhythm drives Ghost Breath and Hypnogram throb, binding visual motion to binaural entrainment. Fluid orb pulses reactively as literal interface to acoustic input. No harsh shadows or neon — premium glassmorphism throughout.

## Constraints
- No harsh colors; preserve sleep environment (eye strain prevention).
- All glows use soft OKLCH values (low chroma, high blur).
- Animations synced to 1.5 Hz Delta frequency for circadian consistency.
- Ghost Breath activates after exactly 60s inactivity; user interaction resets timer.
- Hypnogram SVG renders post-sleep data only; no real-time curve updates during active sleep.
