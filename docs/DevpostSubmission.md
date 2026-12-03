# Devpost Submission Draft

Draft text for the Devpost form, written against [Hackathon/HowToStandOut.md](Hackathon/HowToStandOut.md). Paste each block into the matching field. Fill the `TODO` items when they exist; do not paste a claim that the repo cannot back up. Facts here come from [KiroUsage.md](KiroUsage.md), [SubmissionChecklist.md](SubmissionChecklist.md) and the README.

## The 30-second test

A stranger should learn three things from the first paragraph: what it does, who it is for, why it matters.

- **What:** PhantomTrace shows which program is stopping a Mac drive from ejecting, and helps release it safely.
- **Who:** Anyone who has seen Finder's "The disk wasn't ejected because one or more programs may be using it", and developers with stray terminal shells.
- **Why:** Finder never names the program or says how to free the drive, and in a terminal-heavy workflow you cannot guess which shell or agent holds it.

## Project name and tagline

PhantomTrace. "Why can't I eject? A friendly ghost tells you."

## Elevator pitch (under 200 characters)

A retro Mac ghost that names the exact program keeping your drive from ejecting, then releases it step by step, gentlest option first.

## Description (paste into "About the project")

**In short.** PhantomTrace is a Mac app that tells you which program is stopping a drive from ejecting, and helps you release it without losing work. It is for anyone who has seen Finder's "The disk wasn't ejected because one or more programs may be using it", and especially for developers with stray terminal shells and coding agents. Finder never names the program or says how to free the drive; PhantomTrace does both, gentlest option first.

**Inspiration.** Every Mac user meets Finder's "one or more programs may be using it" message. It never says which program, or how to free the drive. It is worst for developers: with many terminals, shells and coding agents open, you cannot tell which one holds the USB drive, and you do not want to close all your work just to eject it. Classic utilities such as *What's Keeping Me?* answered that question in the System 7 and Mac OS 9 era. PhantomTrace resurrects that single-purpose idea for modern macOS (Resurrection category).

**What it does.** Right-click a stuck drive in Finder and choose the Quick Action "Why Can't I Eject?". PhantomTrace shows every process holding the volume with its name, process ID, user, lock type (working directory or open file) and exact file path. If you want to fix it, a four-step pipeline runs only the step you pick, after showing a plan:

1. Egress Shells: `cd ~` in idle terminal shells, without killing the session.
2. Graceful Request: ask applications to quit.
3. Banish Locks: a targeted kill, only after an explicit confirmation naming each process.
4. Clean Handoff: a normal unmount once a fresh scan finds zero locks.

It rescans after every step and never touches protected processes (`launchd`, `Finder`, `WindowServer` and others) or protected volumes. It is local only: no network, no telemetry, zero runtime dependencies.

**How it was built with Kiro.**

- **Specs** (`.kiro/specs/`): a master spec with EARS-style requirements and correctness properties, plus a scaffolding spec. The project log cites requirement numbers for each change.
- **Steering** (`.kiro/steering/`): 11 files covering product, safety, tech, testing, structure and more. Some became lint rules, for example "no `print` in Core" and "no networking APIs".
- **Agent hooks** (`.kiro/hooks/`): `project-log-check`, `pre-commit-check` (lint and tests), `lint-on-save` and `kiro-gitignore-guard`. Real blocked-commit output is recorded in KiroUsage.md.
- **Property-based testing**: tests for the `lsof` parser and the safety policy. One found a real bug, where `/private/var/vm` slipped past the protected-volume check.
- **Custom agent** (`.kiro/agents/safety-reviewer.json`) and a reusable prompt (`.kiro/prompts/score-hackathon.md`).
- **Power**: `swift-expert` guided a concurrency audit (decision D-021).
- Kiro drove the real running app through the Accessibility API to record the demo clips, and found two UI bugs while doing so (one had hidden failed actions from the screen since the first build). This was not something I would have set out to build before Kiro.

**Design.** Platinum Retro Gothic: a System 7 style platinum window haunted by a ghost mascot that changes color (yellow, red or green) with the state of the volume. Buttons have a little mischief ("Summon the Phantom Trace", "Proceed, if you dare", "Retreat to the Shadows") while every action says exactly what it will do.

**Where the look comes from.** The visual style carries over from the owner's 2025 Kiroween entry, West of Haunted House, a spooky retelling of the classic text game Zork. The look and feel, including the diagnostic portal, the shackled volume with padlocks and the shattered chains and portcullis, was carried over through the image prompts. The images and all the code are new for this entry; no image files or code came from that entry. The video says this too. Details are in the README and [Assets.md](Assets.md).

**Challenges.** Drive paths in Finder can be aliases of the real path, so the app resolves them before matching. The `lsof` tool escapes unusual file names in ways the spec missed, which showed up only in a real capture. macOS reports a busy drive through a coded error value that has to be decoded. Each was found by a real run and is recorded in the project log.

**What is next.** Notarization for a downloadable build, VoiceOver and Reduce Motion testing, and a spec change for the `lsof` short escapes.

**Built to outlast the hackathon.** MIT licensed, zero runtime dependencies, no network. The read-only `phantomtrace` CLI works in scripts and over SSH, and the Core library has no AppKit code, so the parser, classifier and safety policy can be reused.

## Best Ghost of Kiroween Past (bonus prize)

Eligibility is checked from the Submission Form and Devpost's Kiroween 2025 records (Rules.md), not from the video. On the form, confirm that you registered for Kiroween 2025 (West of Haunted House). The video narration and this text are the supporting disclosure.

## Built With

Kiro, Swift 6, AppKit, DiskArbitration, SwiftPM, swift-property-based, SwiftLint, Remotion (demo video tooling only), macOS.

## Testing instructions for judges

Build and run on macOS (tested on 27.2.1; no Xcode needed, Command Line Tools are enough). The full steps are in the README. Short version:

```
swift build && swift test
Scripts/make-app.sh && open build/PhantomTrace.app
Scripts/install-quick-action.sh
Scripts/demo/setup-demo.sh     # throwaway disk image with a held file and an idle shell
```

Then enable the Quick Action in Finder (right-click > Quick Actions > Customize...) and right-click the demo volume on the Desktop. Use only the throwaway image, never a real drive. `Scripts/demo/teardown-demo.sh` cleans up.

Note: the app is ad-hoc signed and not notarized, so build it from source. A downloaded copy would be blocked by Gatekeeper.

## Links to fill in

- GitHub: https://github.com/iolaire/PhantomTrace
- Demo video (YouTube, public, under 3 minutes): https://youtu.be/P3He7COqWzA
- Blog post (Bonus Blog Prize): https://dev.to/iolaire/why-cant-i-eject-this-drive-finder-knows-and-it-will-not-say-1jhe
- Social post starting `#KiroweenHackathon26` (Social Blitz): https://lnkd.in/p/epfKk2b7

## Before pressing Submit

- [ ] Read the "In short" paragraph aloud: does it pass the 30-second test?
- [ ] Elevator pitch is under 200 characters (currently 134).
- [ ] Remove the "Blog post" and "Social post" lines, or fill them in; no `TODO` text goes into the form.
- [ ] "Built With" lists Kiro.
- [ ] The video shows a spec, a hook or steering on screen.
- [ ] Repo is public, `.kiro` is tracked, no keys or secrets in the repo (a scan of tracked files on 2026-11-26 found none).
- [ ] Video is public on YouTube and under 3:00.
- [ ] Deadline: Fri, Dec 4, 2026, 2:00 PM PT.
