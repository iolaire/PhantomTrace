# PhantomTrace Hackathon Score Review
Date: 2026-11-28. Deadline: 2026-12-04, 2:00 pm PT (22:00 UTC). 6 days left.
Category: Resurrection (`.kiro/steering/hackathon.md`). Method: delta review against the 2026-11-14 review (HEAD 467cb3a). Rules.md and Faq.md unchanged since then; only `docs/Hackathon/HowToStandOut.md` was added (Devpost email, advice not rules). Criteria are equal weight, 10 points each. I did not launch the app or watch the video.
Checks: not re-run; last result in the 2026-11-14 review: `swift build` pass, `swiftlint --strict` 0 violations, `swift test` 274 pass, 2 known issues. `git diff --stat 467cb3a HEAD -- Sources Tests Package.swift Scripts App` is empty, so those results still apply. Not verified on this platform by me.
New since 2026-11-14 (commits aa9d19e, f1281bb): README expanded, voice-over WAVs and scene data in `demo/`, `docs/DevpostSubmission.md` draft, YouTube link added.

## 1. Verdict
- Stage One: PASS. No disqualifying defect found. One item to confirm by hand: the YouTube video must be public (see blockers).
- Total: 33 / 50 (was 29). Presentation rises from a capped 3 to 6 because a 161 s voiced video now exists. Realistic ceiling with the remaining work: about 36 to 37.
- Summary: a safety-first, well-tested tool with real spec, steering, hook, agent, and property-test evidence and a coherent themed UI. It now has a video, but the Devpost form is unsubmitted, accessibility is untested, MCP is unused, and the idea is a modest revival.

## 2. Score table
| Criterion | Score | Reason |
|---|---|---|
| Potential Impact | 6 | Common annoyance with a working fix, but one-Mac testing and a niche audience. |
| Technological Implementation | 8 | Specs, 11 steering files, 4 hooks with captured output, custom agent, power, property tests that found real bugs. No MCP. |
| Design | 7 | Cohesive Platinum UI in 8 real captures; VoiceOver, Reduce Motion, drop target untested. |
| Innovation/Idea | 5 | Faithful revival of "What's Keeping Me?" plus a graduated safe pipeline; overlaps existing tools. |
| Presentation | 6 | Voiced 161 s video on YouTube (oEmbed resolves) with a clear flow; not watched by me, public status unconfirmed, Kiro scenes are replays. |
| Total | 33 / 50 | |

## 3. Blockers (by severity)
1. Video public status unconfirmed. `https://www.youtube.com/oembed?url=https://youtu.be/P3He7COqWzA` returns title "PhantomTrace demo", so the video exists and is embeddable. oEmbed also works for unlisted videos, and `docs/SubmissionChecklist.md` lines 16 and 52 still say "confirm public". Rules require public.
2. Devpost form not submitted: description, test instructions, category and bonus selection, Kiro write-up unticked (`docs/SubmissionChecklist.md` lines 23, 24, 27, 28). Drafts exist in `docs/DevpostSubmission.md` (89 lines). Unverifiable from the repo.
3. Resolved: owner confirmed 2026-11-28 that the video has no music and no third-party trademarks; `docs/SubmissionChecklist.md` line 17 ticked. Owner statement only; not checked by me.
4. Low risk: downloaded app is blocked by Gatekeeper (ad-hoc signed, not notarized); README says build from source. No second-Mac fresh-clone run.
5. Low risk: ghost art is Gemini-generated and "Kiro-inspired"; provenance is an owner statement (`docs/Assets.md`).

## 4. Per-criterion detail
### Potential Impact: 6
- + Real, widespread problem (Finder's generic eject error); opt-in pipeline with preview and rescan (`Sources/PhantomTraceCore/Resolution/`), plus a CLI.
- + README now has motivation and "Beyond the hackathon" text (commit aa9d19e).
- - Tested by the owner on one Mac (`docs/ManualQA.md`: 34 checked, 73 open boxes); install needs a source build and Terminal Automation consent.
- - Audience is Mac users with external drives and developers; no usage evidence beyond the owner.
- Biggest lever: fresh-clone run on a second user account, with fixes.
### Technological Implementation: 8
- + Master spec drives work-log rows; 11 steering files; custom lint rule `no_print_in_core`; single `SafetyPolicy` choke point with identity re-check (`ResolutionPipelineSafetyRecheckTests`).
- + Real hook output in `docs/KiroUsage.md`; bugs found by Property 10 (`/private/var/vm`), the integration test (`0xC000|EBUSY`), and `Tests/Fixtures/real_capture_macos.lsof`.
- - MCP unused (`.kiro/settings/mcp.json` absent). `.kiro/agents/safety-reviewer.json` was never run as an agent; `lint-on-save` never fired from the IDE.
- - No steering with/without comparison; surface differences (IDE/CLI/Web) not written up.
- Biggest lever: run `safety-reviewer` for real on a diff and log it; capture an IDE save-hook result.
### Design: 7
- + Platinum window chrome, nine-slice sprites, themed dialogs (`Sources/PhantomTraceUI/`); 8 captures in `docs/screenshots/`.
- + Accessibility code present in UI files (labels, motion handling by grep).
- - VoiceOver, Reduce Motion, drop target untested (`docs/SubmissionChecklist.md` Known gaps).
- - Little mischief or humor in microcopy compared with what the judges' guidance asks for (`docs/Hackathon/HowToStandOut.md`); start window screenshot not kept.
- Biggest lever: run and record VoiceOver and Reduce Motion QA.
### Innovation/Idea: 5
- + Locks classified by process role with a least-destructive escalation ladder.
- + Kiro drove the real app through Accessibility to record clips and found two bugs (`docs/KiroUsage.md`).
- - Same concept as What's Keeping Me? plus `lsof`; novelty is the safety pipeline and skin.
- - No capability other tools lack beyond the staged release.
- Biggest lever: make the video's one example show what Finder and `lsof` cannot do.
### Presentation: 6
- + 161.28 s render (`ffprobe` on `demo/out/phantomtrace-demo.mp4`), voice-over WAVs tracked in `demo/public/audio/`, scenes in `demo/scenes.json`; link in README line 47.
- + Eight screenshots in README; Devpost draft follows the 30-second test (`docs/DevpostSubmission.md`).
- - Video not verified by me; 161 s leaves only 19 s margin, and the stand-out guidance asks for the product within 15 s (`docs/demo-script.md` claims about 5 s, unchecked).
- - Kiro scenes are terminal replays, not live IDE footage (`docs/SubmissionChecklist.md` line 53); the final-page 30-second test is not run.
- Biggest lever: watch the upload end to end while logged out, confirm public, and tighten anything that stalls.

## 5. Submission completeness and bonuses
| Item | Status |
|---|---|
| Text description | Drafted in `docs/DevpostSubmission.md`; not submitted (unverifiable) |
| Working app URL and test instructions | Partial: GitHub URL and README Build/Run; no release |
| YouTube link | Done in repo (`https://youtu.be/P3He7COqWzA`); public status unconfirmed |
| GitHub URL | Done (`https://github.com/iolaire/PhantomTrace`) |
| Category and bonus selection | Unverifiable |
| Write-up: IDE/CLI/Web/Crew | Weak: surfaces labelled per row, differences not written |
| Write-up: custom agents | Partial: defined, dry-run only |
| Write-up: hooks | Done: captured block output; no IDE `lint-on-save` |
| Write-up: specs vs vibe coding | Partial: no comparison |
| Write-up: steering | Done with lint/test evidence; no before/after |
| Write-up: MCP | Not used, stated plainly |
| Write-up: property tests | Done, with real bugs |
| Write-up: powers | Done: `swift-expert`, two logged uses |

| Prize | Readiness | Condition |
|---|---|---|
| Best Demo | Partial | Top 10% overall and top Presentation; video exists, unjudged. |
| Bonus Blog Prize | Not started | Public third-party post stating it was written for Kiroween 2026. |
| Social Blitz | Not started | Post starting `#KiroweenHackathon26` with the link submitted. |
Team prizes: Best Ghost of Kiroween Past is relevant (2025 entry; confirm on the form, video scene `s04b-heritage` and README disclose it). Kiro Crew App, Startup, Student not relevant.

## 6. Action plan (6 days left; submit by 2026-12-03)
| # | Action | Gain | Hours | Criterion |
|---|---|---|---|---|
| 1 | Open the YouTube link logged out; set visibility to Public; tick checklist lines 16 and 52 | Blocker | 0.25 | Presentation |
| 2 | Paste `docs/DevpostSubmission.md` into the form, choose category and bonuses, submit with a margin | Required | 1.5 | Submission |
| 3 | Post `#KiroweenHackathon26` with the video link; add it to the form | Bonus | 0.5 | Bonus |
| 4 | Run `safety-reviewer` on a real diff and capture an IDE save-hook result; log in `docs/KiroUsage.md` | +0.5 | 1 | Tech |
| 5 | Run VoiceOver and Reduce Motion QA; record in `docs/ManualQA.md` | +0.5 to +1 | 2 | Design |
| 6 | Fresh-clone test on a second user or Mac, README only | Risk | 2 | Impact |
| 7 | Publish a third-party blog post naming Kiroween 2026 | Bonus | 2 | Bonus |

## 7. Honesty check
Claims the repo does not fully support:
- `README.md` line 145 says fuzz tests cover `lsof`/`fuser` output; `LockDiscoveryEngine.swift` runs `fuser -c` but no fuser parser or property test was found in the 2026-11-14 review. Not rechecked; treat as overstated.
- Commit `1ad77c7` says "add MCP settings"; no MCP config is tracked. History mismatch only.
- `docs/SubmissionChecklist.md` line 14 says 259 tests; the last run showed 274.
- `docs/SubmissionChecklist.md` lines 22 to 28 and 52 mix done and pending states; the video link was "given by the owner", not checked by the repo until now (oEmbed only).
- Hooks "active during the build" and the 2026-11-12 manual pass are owner-reported; only the 2026-11-14 hook blocks have output.
- Public GitHub status and MIT detection come from the 2026-11-13 API check, not re-run today.
- Art provenance and "ghost distinct from Kiro" are owner statements.
Scores capped for missing evidence:
- Presentation 6, not higher: video not watched, public status unconfirmed, Kiro scenes are replays.
- Design held at 7: accessibility untested; app not launched by me.
- Tech held at 8: no MCP; agent never run; no IDE save-hook output.
- Impact held at 6: single-machine testing.
