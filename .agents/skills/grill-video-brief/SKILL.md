---
name: grill-video-brief
description: Interview the user in short, adaptive rounds and turn a rough IT-service video idea into a production-ready Remotion brief. Use when the user asks to plan, scope, storyboard, revise, or build a service-introduction video; invokes grill-me-like questioning; provides incomplete creative direction; or needs requirements captured in VIDEO_BRIEF.md before implementation.
---

# Grill Video Brief

Turn ambiguous video ideas into explicit, testable production requirements without overwhelming the user.

## Interview workflow

1. Inspect existing `VIDEO_BRIEF.md`, source files, and supplied assets before asking anything.
2. State known facts and assumptions in two or three concise lines.
3. Ask one to three high-impact questions per turn. Prefer questions whose answers change narrative, layout, duration, or asset strategy.
4. Challenge vague answers with concrete alternatives and surface contradictions.
5. Do not repeat answered questions. Record provisional defaults for skipped or unknown items.
6. Continue until all blocking fields in `references/brief-schema.md` are resolved. Optional fields may remain marked `TBD`.
7. Summarize the proposed brief and ask for confirmation before production implementation.
8. After confirmation, create or update `VIDEO_BRIEF.md` using the exact schema in `references/brief-schema.md`.

## Question strategy

Cover these gates in order, skipping facts already known:

1. Outcome: audience, problem, single takeaway, call to action.
2. Story: service promise, proof, priority features, required wording.
3. Delivery: runtime, aspect ratio, platform, language, captions, narration.
4. Art direction: mood, references, colors, typography, UI realism, motion intensity.
5. Assets: logo, screenshots, recordings, icons, fonts, music, licensing.
6. Constraints: free-only tools, deadline, hardware, privacy, forbidden content.
7. Acceptance: must-have scenes, review checkpoints, definition of done.

Ask the smallest question that unlocks the next decision. When the user wants speed, present a recommended default and ask only whether to accept it.

## Production handoff

After the brief is approved:

- Translate the narrative into timed scenes whose total duration matches the composition.
- Give every scene a purpose, on-screen copy, visual description, motion cue, duration, and asset dependency.
- Distinguish confirmed content from assumptions and `TBD` items.
- Keep all free-only or non-commercial constraints explicit.
- Invoke the installed Remotion best-practices skill before writing or editing Remotion code.
- Require a type check, representative still renders, and a draft video render before declaring completion.

## Interaction rules

- Use the user's language.
- Keep each interview turn scannable and conversational.
- Never fabricate product claims, metrics, testimonials, or screenshots.
- Do not begin a large implementation while a blocking brief field is unresolved.
- If the user supplies an existing storyboard, critique gaps and interview only for missing decisions.
