# Demo Script

The demo length target is at most 3 minutes (180 seconds). The Rules require a public YouTube video, under 3 minutes, that shows the app running on a Mac. This is a plan and the video has not been recorded. The app, Quick Action, and window flow passed the owner's manual end-to-end test on 2026-11-12, so recording can start once the setup below is rehearsed.

Source flow: [ProjectOverview.md](ProjectOverview.md). Visual targets: [LookAndFeel](LookAndFeel/README.md).

## Setup (before recording)

Use a throwaway disk image, never a real drive.

1. Create and attach a small image, for example `hdiutil create -size 20m -fs APFS -volname DemoDrive demo.dmg`, then `hdiutil attach demo.dmg`.
2. Create the haunting: in Terminal, `cd /Volumes/DemoDrive` and leave the shell idle (a cwd lock). In another process, hold a file open (for example `tail -f /Volumes/DemoDrive/notes.txt`, or open a document from the volume in a GUI app).
3. Install the Quick Action (`Scripts/install-quick-action.sh`), enable it under Quick Actions > Customize in Finder, and confirm Terminal automation permission is granted.
4. Close notifications, set a clean Desktop, and hide unrelated windows. No third-party trademarks, music, or copyrighted material in frame.

## Timeline (placeholder-voice draft: about 123 s, limit 180 s)
Reworked on 2026-11-26 against [Hackathon/HowToStandOut.md](Hackathon/HowToStandOut.md): the product is on screen working by about second 5, the old-way and heritage beats are cut (team story belongs in the written description), and Kiro gets two on-screen scenes. The exact words to record are in [demo/NARRATION.md](../demo/NARRATION.md), generated from `demo/scenes.json`.
| Scene | Beat | On screen | Narration idea |
|---|---|---|---|
| `s00-intro` (4 s) | Opening image | The finished poster: yellow ghost, "PhantomTrace", "Why can't I eject?" | "Finder will not say what is holding this drive. PhantomTrace will." |
| `s01-finder-fails` (6 s) | The problem | Finder's own failure dialog (`finder-eject-fails.png`) | "Finder says a program is using this drive. It never says which one, or how to free it." |
| `s03-trigger` (8 s) | The trigger, product working | Right-click the volume, Quick Actions, "Why Can't I Eject?", the window opens | "Right-click the stuck drive... the ghost appears." |
| `s04-reveal` (12 s) | Reveal | Lock list: process name, pid, user, category, path | "With terminals and agents open, you cannot guess what holds the drive. It names every process." |
| `s04b-heritage` (11 s) | Ghost of Kiroween past | The Cannot Put Away window | "The look carries over from my 2025 entry, West of Haunted House, through the image prompts. The images and all the code are new." |
| `s05-safety` (10 s) | Safety | Plan preview with skipped locks and reasons | "Nothing runs until you choose it." |
| `s06-egress` (10 s) | Stage 1 | Terminal prompt returns to `~`, shell alive | "The idle shell goes home, so you keep your work." |
| `s07-graceful` (9 s) | Stage 2 | App quits, table rescans | "Rescan after every stage." |
| `s08-banish` (8 s) | Stage 3, quick | Banish confirmation, default Cancel | "A last resort, with confirmation." |
| `s09-handoff` (8 s) | Clean Handoff | VOLUME RELEASED, volume leaves Finder | "Zero locks, then a normal unmount." |
| `s10-kiro` (14 s) | Kiro: spec, steering, hook | `.kiro` listing, the Protected_Volume spec line, a captured hook block (replayed, labelled) | "A spec defined what a protected volume is... hooks block a commit." |
| `s10b-kiro-tests` (12 s) | Kiro: property test | A real `swift test` run of the protected-volume property tests | "A property test found a real bug: /private/var/vm." |
| `s11a-about` (12 s) | About me | Photo, short bio, list of five hackathon entries (from `docs/iolaire About.md` and `docs/iolaire Hackathons.md`) | "I'm Iolaire McFadden... PhantomTrace is my fifth hackathon entry." |
| `s11-close` (8 s) | Close | Title card, Resurrection category | "Resurrecting What's Keeping Me for modern macOS." |
Cut from the video on purpose: `s02-old-way` (lsof replay) and the recorded `s01-problem` clip (replaced by the Finder dialog still in `s01-finder-fails`). `s04b-heritage` stays, short, for the Best Ghost of Kiroween Past prize. Cut clips and stills stay in the repo.
The draft has a lot of slack. Your own voice will run longer than the machine voice, so check the total after recording. Prefer cutting words to adding scenes: judges watch many videos.

## Permissions for recording and screenshots

Screen clips, hands-free recording (`Scripts/demo/record-flow.sh`) and automated screenshots need macOS Accessibility, Screen Recording and Automation for the app that runs them (Kiro, Kiro Crew, or your terminal). Turn them on only while recording, then off again:

- Check: `Scripts/demo/privileges.sh status`
- Turn on: `Scripts/demo/privileges.sh grant`, then switch each on by hand and restart the app (macOS does not allow a script to do this)
- Turn off: `Scripts/demo/privileges.sh revoke --yes`

Full steps, the by-hand version, and what each permission allows: [demo/CLIPS.md](../demo/CLIPS.md#turn-the-recording-permissions-off-and-on).

## Making the video (Remotion kit)

The video is built from the `demo/` project, one scene per beat of the timeline above: [demo/README.md](../demo/README.md). The narration text lives in `demo/scenes.json`, and [demo/NARRATION.md](../demo/NARRATION.md) is the guide for editing it and recording your own voice.

1. Set up the throwaway drive: `Scripts/demo/setup-demo.sh` (add `--headless` for no Terminal window). Reset after a take with `Scripts/demo/teardown-demo.sh`.
2. Record each short clip (full guide: [demo/CLIPS.md](../demo/CLIPS.md)): `Scripts/demo/record-clip.sh <scene-id> 12`. Required clips: `s03-trigger`, `s06-egress`, `s09-handoff`. The others use screenshots or a terminal replay until you record them.
3. Record your voice per scene into `demo/public/audio/<scene-id>.wav`.
4. `cd demo && npm install && npm run studio`, then `npm run render`.

Status (2026-11-26): five clips are recorded (`s01-problem` is no longer used; `s03-trigger`, `s06-egress`, `s07-graceful`, `s09-handoff` are), the narration text is matched to them, and a 93 s draft plays with machine-voice placeholders. Your own voice-over is not recorded yet; read it from `demo/NARRATION.md`.

## Mention Kiro (judging)

Two scenes (`s10-kiro`, `s10b-kiro-tests`, about 26 seconds) show `.kiro`, a spec line, a hook block, and a property-test run, with a line on how each shaped the build. The terminal text is replayed from real captured output and labelled as such. Optional upgrade: record the same thing live in Kiro IDE. Evidence belongs in [KiroUsage.md](KiroUsage.md).

## Fallbacks and checks

- Rehearse twice; reset the image between takes (detach, recreate, re-haunt).
- If Terminal automation is denied, show the manual-instruction path for Stage 1 instead.
- Confirm the recording shows macOS 27.2.1 (build 26B131) and a visible clock or About screen if possible.
- Upload as public on YouTube, then paste the link into [SubmissionChecklist.md](SubmissionChecklist.md) and the submission form.
