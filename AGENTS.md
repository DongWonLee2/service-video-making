# Remotion video production rules

## Workflow

- Treat `VIDEO_BRIEF.md` as the source of truth for narrative, timing, assets, and acceptance criteria.
- Invoke `$grill-video-brief` when the brief is missing, still draft, contradictory, or materially incomplete.
- Do not implement the full video until the brief status is `approved`.
- Invoke `$remotion-best-practices` and its relevant child guidance before writing or editing Remotion markup.

## Project layout

- Keep planning and decisions in `VIDEO_BRIEF.md`.
- Keep the Remotion application in `video/`.
- Put reusable visual primitives in `video/src/components/`.
- Put composition-level timelines in `video/src/compositions/`.
- Put scene implementations in `video/src/scenes/`.
- Put dimensions and timing constants in `video/src/config/`.
- Put visual tokens in `video/src/design/`.
- Put media in `video/public/assets/` and record its origin in `video/public/assets/ATTRIBUTION.md`.

## Constraints

- Use only free and locally runnable tooling unless the user explicitly changes this constraint.
- Do not invent product claims, metrics, testimonials, UI screenshots, or licenses.
- Animate from `useCurrentFrame()` with Remotion timing utilities. Do not use CSS transitions, CSS keyframes, or Tailwind animation classes.
- Keep important content within the safe area and preserve one clear focal point per scene.
- Prefer scene sequencing over shrinking text or crowding a frame.

## Verification

- Run `npm run lint` from `video/` after code changes.
- Render representative stills with `npm run still:check` for visual inspection.
- Render a half-scale draft with `npm run render:preview` before the final render.
- Confirm that scene durations sum to the composition duration.
