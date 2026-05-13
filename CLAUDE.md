# Prototype Share — build context

This folder is the working directory for **[project name — TBD, pick in Session 2]**: an ephemeral HTML prototype share with the design rationale baked in. Open-source weekend build, public launch **Thursday June 4, 2026**.

The deeper framing — keep this in mind, but don't let it influence v1 scope:
> *"It's not a file host. It's a primitive for meetings that happen when they need to happen."* The digital equivalent of walking up to someone and asking *"got a minute?"* — if yes, conversation happens now; if no, the link expires and they come back when ready, with the same engagement intact.

## How to start a session
1. Read `scratchpad.md` end to end the first time, then skim §"Brand Narrative" and §"v1 Build Plan" each subsequent session.
2. Open `timeline.html` in a browser. The "Next Up" hero tells you which session to do, the block deadline, and how much time is left in the current block.
3. Pick the next unchecked session. That's where you start.

## How Kuba works (read this once, internalize it)
- **Burst mode.** Sessions are 30–90 minutes, not days. Each has a hard timer cap. When the timer rings, **commit what's there and walk away** — even if it's broken or imperfect. The timer *is* the discipline. Going over the cap is scope creep dressed up as progress.
- **Fun/Boring structurally alternates.** Schedule never has two boring sessions in a row. The reward is in the schedule, not in willpower.
- **Specialist advisor before each session.** Kuba kicks off a Claude Code agent for tactical advice before starting. Match the advisor to the session type:
  - Twitter sessions → *Twitter personal-brand strategist*
  - Backend sessions → *Cloudflare Workers expert*
  - Viewer / drawer → *frontend-design + interactions*
  - Skill (Session 10) → *Claude Code skill author*
  - Launch day → *launch-day playbook*
  - Retro → *reflective writing / lessons-learned*
- **Security reviewer — standing agent.** Whenever advisor agents are spawned for a code-touching, infra-touching, or auth-touching session, **also spawn a security review agent in parallel**. Its job: scan the diff (or planned scope) for credential leaks, XSS/CSRF/injection, iframe sandbox gaps, missing rate limits, weak ID generation (`Math.random` etc.), and OWASP-top-10 patterns. Output: a punch list of must-fix vs polish-later. Run before commit / deploy, not after. For purely-prose sessions (README polish, launch thread, retro) the security agent is optional. Skipping the security agent on a code session is a deliberate decision that should be noted in the scratchpad.
- **No mid-session feature creep.** If a new idea pops up while building: write it on a sticky note, drop it in `v2-backlog.md`, keep going. Do not extend scope inside a burst.
- **No tests for v0. No marketing site. No configurability.** README is the marketing site. Hardcoded API URLs are fine.

## The two public challenges (the through-line)
The Day-1 commitment tweet (Session 5) names two challenges. Every progress tweet implicitly answers *"is he going to make it?"*:
1. **Budget:** ≤ **$40** of AI/infra spend across the entire build (Anthropic Max dashboard tracks).
2. **Audience:** at least **1 stranger I don't know** stars the GitHub repo.

The hook: *"I keep having ideas I do nothing about. So I'm committing in public."*

## Files in this folder
| File | What it is | When to touch it |
|---|---|---|
| `scratchpad.md` | The full project history — interview, decisions, brand narrative, schedule, post-launch plan | Read at session start; append journal entries at session end |
| `timeline.html` | Interactive 17-session checklist with block-aware "next up" hero, persistent in localStorage | Open at every session; tick boxes as you complete tasks |
| `ikohi.html` | Personal site — vulnerable hero + commitment hero card + "almost done" project slider | Iterate as Kuba's personal brand evolves; deploy before Session 5 |
| `README.md` | The project README | Write in Session 3 (rough), polish in Session 13 |
| `LAUNCH.md` | Launch thread draft | Start in Session 5, refine in Session 15 |
| `v2-backlog.md` | Catch-all for ideas that surface mid-build | Append-only; never act on these inside v1 |
| `TODO-infra.md` | Any unfinished Cloudflare config | Created if Session 4 hits the 90-min cap before working |

## Whatever you do, do not
- Pivot toward the v3 (Slack embedding) or v5 (live multiplayer + transcription) vision mid-build. They're real ideas. They're for the post-launch brand essay and the 2-week-after retro. Not for v1 code.
- Build configurability, plugins, account systems, dark mode, mobile-first viewer, multi-file uploads, or anything else outside the 17-session plan in `scratchpad.md`.
- Skip the scratchpad-cleaning step before publishing — the recipient sees the destination, not the journey.
- Get drunk on the framing. The boring HTML host has to ship first.

## Current state
Sessions begin **Mon May 11**. As of folder creation: 0/45 tasks complete, all 17 sessions open. Open `timeline.html` for live state.
