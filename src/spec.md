# Specification

## Summary
**Goal:** Build an inclusive gender identity + pronouns registration app that requires Internet Identity sign-in, lets users register and edit their info, and shows secondary aggregate stats in a joyful, welcoming theme.

**Planned changes:**
- Gate the app behind Internet Identity: show a friendly sign-in-required message when unauthenticated and hide all registration/status UI until signed in.
- Add backend persistence keyed by user Principal for gender label + pronouns with created/updated timestamps, including stable storage across upgrades.
- For signed-in users without a registration, show the exact supportive prompt and provide a form to select from already-registered gender labels or enter a custom label, plus pronouns input and explicit guidance to define their own if none fit (including feeling like no gender).
- For signed-in users with a registration, display their saved gender/pronouns prominently with affirming messaging and an obvious entry to edit.
- Implement edit flow to update gender/pronouns (same options as registration) and show an affirming congratulatory message after successful update.
- Add backend queries and UI display for aggregate stats: total registrations and per-gender-label counts, shown as a clearly secondary section that doesn’t block the primary user status area.
- Apply a cohesive, joyful, welcoming visual theme across all states, avoiding a blue/purple-dominant palette.
- Add and render a generated static hero illustration from the frontend public assets.

**User-visible outcome:** Users must sign in with Internet Identity to access the app; once signed in they can register or edit their gender label and pronouns with supportive messaging, see their current saved info, and view secondary aggregate registration statistics, all within a warm, welcoming themed UI with a hero illustration.
