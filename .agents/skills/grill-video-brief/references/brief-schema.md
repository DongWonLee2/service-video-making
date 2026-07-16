# Video brief schema

Use this exact top-level structure for `VIDEO_BRIEF.md`.

## 1. Project status

- Status: `draft`, `approved`, `in-production`, or `rendered`
- Last updated
- Decision owner

## 2. Objective

- Service name and one-line description
- Target audience
- Audience problem
- Single takeaway
- Call to action

Blocking: audience, single takeaway, and call to action must be explicit.

## 3. Deliverable

- Runtime in seconds
- Resolution and aspect ratio
- Frame rate
- Target platform
- Language
- Captions
- Narration
- Output format

Blocking: runtime, dimensions, and narration decision must be explicit.

## 4. Narrative

- Opening hook
- Problem
- Product promise
- Priority features in order
- Proof or demonstration
- Closing message
- Required exact wording

Blocking: hook, promise, priority order, and closing must be explicit.

## 5. Art direction

- Style keywords
- Reference links or descriptions
- Color palette
- Typography
- UI presentation style
- Motion character and intensity
- Accessibility constraints

## 6. Assets and licensing

Create a table with columns: `Asset`, `Path/source`, `Status`, `License`, `Scene use`.

Never mark an unavailable asset as confirmed. For free-only projects, record the license or origin of every third-party asset.

## 7. Scene plan

Create a table with columns: `#`, `Time`, `Purpose`, `On-screen copy`, `Visual`, `Motion`, `Audio`, `Assets`, `Status`.

The scene durations must sum to the deliverable runtime. Keep on-screen copy short enough to read at the planned duration.

## 8. Constraints and non-goals

- Budget and paid-service restrictions
- Deadline
- Hardware/render limitations
- Privacy restrictions
- Forbidden claims or visuals
- Explicit non-goals

## 9. Acceptance checklist

- Product claims verified
- Copy approved
- All assets available and licensed
- Scene durations sum correctly
- Type check passes
- Representative stills reviewed
- Draft render reviewed
- Final render settings recorded

## 10. Open decisions

Create a table with columns: `Decision`, `Why it matters`, `Owner`, `Due`, `Default if unanswered`.

Keep unresolved blocking decisions at the top.
