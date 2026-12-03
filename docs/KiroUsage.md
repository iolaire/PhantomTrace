# How PhantomTrace uses Kiro

Technology requirement: the project must use Kiro. This page names each Kiro product and feature used in PhantomTrace, what it does in the project, and the evidence. Every claim points to a file in the repository or a row in [ProjectLog.md](ProjectLog.md). What was not used or not tested is stated in "Limits" at the end.

## Summary

| Kiro product or feature | What it does in PhantomTrace | Where |
|---|---|---|
| Kiro IDE (main surface) | Wrote and tested the Swift code, ran the hooks, drove the finished app to record the demo | 116 of 127 work-log rows |
| Kiro Crew | Autonomous batches: design-gap review, demo kit, clip checks | 7 rows |
| Kiro Web | First day only: docs, steering rewrite, project-log hook | 4 rows |
| Specs | Requirements, design and tasks that drove the build order and every log row | `.kiro/specs/` (2 specs) |
| Steering | 11 rule files that kept safety, layering, testing and docs consistent; some became lint rules | `.kiro/steering/` |
| Agent hooks | 4 hooks that block bad commits and lint on save | `.kiro/hooks/`, `Scripts/hooks/` |
| Property-based testing | 24 property suites (500+ iterations) on the parser, safety policy and pipeline; found a real safety bug | `Tests/PhantomTracePropertyTests` |
| Custom agent | `safety-reviewer`: read-only review against the safety steering | `.kiro/agents/` |
| Reusable prompt | `score-hackathon`: scores the project against the judging criteria | `.kiro/prompts/score-hackathon.md` |
| Powers | `swift-expert`: Swift concurrency audit and Swift guidance | `~/.kiro/powers/installed/swift-expert` |
| MCP | Not used by the project | none configured in the repository |

## Specs

- `.kiro/specs/phantomtrace-volume-lock-forensics/` is the master spec: 19 requirements written as "THE system SHALL" statements, a design, and 24 tasks, all checked off. It covers mount resolution, `lsof` discovery, the four-stage resolution pipeline, the safety policy, the CLI, and the three-window app.
- `.kiro/specs/project-scaffolding/` is the scaffolding spec (requirements, design, tasks) that set up SwiftPM, lint, hooks and docs.
- What it did: the task list set the build order (models, parser, classifier, resolver, discovery, safety, pipeline, CLI, app). Each work-log row in `docs/ProjectLog.md` names the task and the requirement numbers it implements. Spec-level decisions (SwiftPM-only packaging, the `PhantomTraceUI` split) were written down before code. Behavior the owner had not yet confirmed was built as labelled `// PROVISIONAL (Req 18.x)` paths and listed in [architecture.md](architecture.md#provisional-behaviors). The correctness properties in the design cite the requirements they validate, and the property tests are named after them.
- Spec errors are raised, not worked around: the real-capture finding below is a proposed spec change, not a silent parser change.

## Steering

Eleven files in `.kiro/steering/`, loaded into every Kiro session:

- `product.md`: mission, principles, entry points, build order.
- `tech.md`: Swift 6, SwiftPM, AppKit, DiskArbitration, zero runtime dependencies, quality gates.
- `structure.md`: Core imports no AppKit; directory and file conventions.
- `safety.md`: one `SafetyPolicy` choke point, protected processes and volumes, escalation order, no shell strings, no network.
- `testing.md`: Swift Testing, mocks for every system effect, round-trip and property coverage, 500+ iterations.
- `swift-conventions.md` (Swift files only): style, bytes-first data, dependency injection.
- `macos-platform.md`: macOS 15.0 floor, 27.2.1 tested, `lsof`, DiskArbitration and permission notes.
- `platinum-ui.md` (UI files only): the Platinum Retro Gothic look and accessibility rules.
- `git-workflow.md`: commit style and gates.
- `documentation.md`: README, project log and checklist upkeep.
- `hackathon.md`: disqualification risks and judging criteria.

What they changed, from the project log:

- `safety.md` and `tech.md` became lint rules. Custom SwiftLint rules ban `print(` in Core and networking APIs in `Sources`, so "no print in Core" and "zero network" are checked by `swiftlint --strict` and do not depend on anyone remembering them.
- `testing.md` shaped the test hardening pass (2026-11-12): its rule against wall-clock dependence removed a `Date()` assertion, and its fail-fast rule added `.timeLimit` traits to suites that wait on long sleeps. It also records that XCTest is unavailable on Command Line Tools, which moved the tests to Swift Testing (D-010).
- `safety.md` set the protected-volume rule that Property 10 tested, which found the `/private/var/vm` bug below.
- `documentation.md` plus the `project-log-check` hook produced the project log: one row per change with the Kiro surface and how it was verified.
- `safety.md` was also the checklist for the 2026-11-15 security review (see Security review).

## Agent hooks

Four hooks in `.kiro/hooks/`; the logic lives in testable scripts under `Scripts/`.

- `project-log-check.json` (PreToolUse, shell): when the agent runs `git commit` with code or config staged, requires `docs/ProjectLog.md` to be staged too, and validates the Kiro surface column of new rows. `[skip-log]` bypasses it for trivial changes.
- `pre-commit-check.json` (PreToolUse, shell): on `git commit`, runs `Scripts/lint-and-test.sh` (`swiftlint --strict`, then `swift test`) and blocks the commit on failure.
- `lint-on-save.json` (PostFileSave, `*.swift`): lints only the saved file.
- `kiro-gitignore-guard.json` (PreToolUse, shell): blocks a commit if `.gitignore` ignores `.kiro`.

Design notes: D-006 records why there are four focused hooks and what was rejected (a post-task test hook that duplicates the commit gate, and a Stop hook that runs every turn). D-008 records a gap found while building them: PreToolUse hooks only see commits the agent runs. Real git hooks in `Scripts/git-hooks/` (enabled by `Scripts/install-git-hooks.sh`) call the same scripts, so hand-typed commits are covered too.

Captured output (2026-11-14, Kiro IDE; deliberate demonstrations on a throwaway branch, deleted, nothing committed):

- `project-log-check` blocked a commit. A one-line change to `PhantomTraceError.swift` was staged with no log row. Kiro intercepted the call ("The tool was NOT executed") and returned:
  ```
  docs/ProjectLog.md is not staged. Add a work-log entry (and a decision or tool entry if relevant), stage it, then commit again. For trivial changes include [skip-log] in the commit message.
  Kiro surface detected here (surface | version | evidence): Kiro IDE | n/a | IDE hook process (VSCODE_IPC_HOOK or VSCODE_PID, no TERM_PROGRAM)
  ```
- `pre-commit-check` blocked a commit. A `print("hook demo")` line was added to Core and staged. The hook ran `swiftlint --strict` over 208 files and ended with:
  ```
  .../Sources/PhantomTraceCore/Models/PhantomTraceError.swift:21:19: error: No print in Core Violation: Use OSLog Logger, not print, in Core. (no_print_in_core)
  Done linting! Found 1 violation, 1 serious in 208 files.
  Commit blocked: lint or tests failed (output above).
  ```
  The `tech.md` rule is enforced twice here, by the custom lint rule and by the commit gate.
- `lint-on-save.sh` was run by hand on a file with a `print(...)` and printed the same custom rule and exited 2.

## Property-based testing

The library is swift-property-based 2.0.1, pinned with `exact:` as a test-only dependency (`PropertyBased`). The runtime has zero third-party dependencies.

- 24 property suites in `Tests/PhantomTracePropertyTests`, each at 500 iterations or more. They cover parser totality on arbitrary bytes, round-trip, byte fidelity, determinism, truncation safety and unknown fields; classification and symlink containment; mount resolution and protected volumes; the safety deny-list, escalation order and identity guard; plan construction, unmount gating, fresh state and discovery idempotence; URL round-trip, path truncation, ghost state, window selection and argument-array fidelity.
- Bug found by a property test: `ProtectedVolumeRefusalPropertyTests` (Property 10) failed on the counterexample `/private/var/vm`. `MountResolver.isProtected` used `standardizedFileURL`, which rewrites `/private/var/vm` to `/var/vm`, so the protected path was not refused. The fix normalizes `.` and `..` lexically and refuses both spellings. `MountResolverProtectionTests` is the regression test. This is a safety rule, and a hand-written example list would likely not have included it.
- Bug found by an integration test: `DiskImageIntegrationTests` (a real throwaway disk image with a held file and a shell) showed that DiskArbitration reports busy as `0xC000 | EBUSY`. `LiveUnmounter` treated it as a generic failure and ran the `diskutil` fallback instead of returning `unmountBusy`. The mock-based tests could not catch this because the mocks encoded the wrong assumption. Fixed and covered by `LiveUnmounterTests`.
- Gap found by a real `lsof` capture: `Tests/Fixtures/real_capture_macos.lsof` was captured on macOS 27.2.1 from a throwaway image. Real `lsof` writes a newline in a name as the two bytes `\n` (also `\b`, `\t`, `\f`, `\r`), which Requirement 4.4 does not list. The parser warns and keeps the bytes. `LsofParserRealCaptureTests` pins today's behavior and marks the desired behavior with `withKnownIssue`. A spec change is proposed and not yet made.

## Custom agent and reusable prompt

- `safety-reviewer` (`.kiro/agents/safety-reviewer.json`, prompt in `.kiro/agents/prompts/safety-reviewer.md`): read-only (write, shell and web are excluded and denied by permission rules), loaded with `safety.md`, `structure.md`, `tech.md` and `testing.md`. It reports `severity | file:line | rule | problem`.
- Its prompt was dry-run once on 2026-11-14 by a general sub-agent over Core Resolution and System, the UI, the app and the CLI. It found two real gaps against `safety.md`: `determinationMilliseconds` was never passed, so the 1000 ms undeterminable-state denial could not fire, and `ResolutionPipeline.execute` did not ask `SafetyPolicy` again before sending. Both were fixed the same day, with `ResolutionPipelineSafetyRecheckTests` as the evidence. That is the loop: steering rule, agent prompt, finding, fix, test.
- `.kiro/prompts/score-hackathon.md` is a reusable prompt that scores the project against the judging criteria and writes `docs/HackathonScoreReview.md`.

## Powers

The `swift-expert` power (with its `swift-general.md` and `swift-api-design-guidelines.md` steering) was used in Kiro IDE. The concurrency audit (decision D-021, 2026-11-12) found three problems in Core: cancellation was swallowed in `ResolutionPipeline.execute` (a cancelled stage kept signalling), a cancelled scan was reported as `lsofUnavailable`, and a semaphore with `Task.detached` blocked the coordinator actor during `.dmg` resolution. The fixes added `PhantomTraceError.cancelled` and `EgressFailure.cancelled`, made the disk-image resolution `async`, made `LiveUnmounter` resume its continuation exactly once, and added `ResolutionPipelineCancellationTests`. The same power gave general guidance during the test hardening pass.

## Security review (2026-11-15, Kiro IDE)

Kiro reviewed the whole project against `safety.md` and `macos-platform.md`: subprocess launching, URL and Quick Action input, signal and unmount paths, terminal scripting, entitlements, scripts and the repository. It found no critical or high-severity issues and five low-severity or informational ones. Three were fixed in commit `da4e763` (decision D-025), each with tests:

- Subprocess output is now capped at 100 MiB; a child that exceeds it is stopped and reported as `commandOutputTooLarge`.
- The `systemDaemon` role (which allows SIGKILL after user confirmation without a prior graceful attempt) now requires an executable under `/System` or `/usr`, so a process that only calls itself `mds` no longer qualifies.
- The process owner is read again right before each signal, so an owner change after planning is denied.

The other two (a small race in Egress Shells between the foreground check and the send, and unmount approval relying on the discovery guard for volume protection) were accepted and documented.

## Kiro surfaces

From the 127 work-log rows in `docs/ProjectLog.md` (the surface is detected by `Scripts/kiro-surface.sh`; Kiro Crew cannot be detected and was set by hand):

- Kiro IDE, 116 rows: the main surface. It runs on the owner's Mac, so it built, tested and linted. All hook output on this page was captured here.
- Kiro Web, 4 rows (2026-11-11): runs in a Linux sandbox, so it wrote only docs and config it could not build: the steering rewrite, the project log and `project-log-check` hook, `docs/architecture.md`, the demo script, and Web detection in `kiro-surface.sh` (D-009).
- Kiro Crew, 7 rows (2026-11-13 and 2026-11-14): autonomous batches. It closed three design gaps in the pipeline (`confirmedDaemons`, `ManualAction`, `StageOutcome.manual`), built the demo kit (`Scripts/demo/` and the Remotion project in `demo/`), checked clips against the narration, and added the intro and heritage scenes.
- Kiro CLI is not claimed.

## Kiro operating the finished app

On 2026-11-13, with Accessibility and Screen Recording granted by the owner, Kiro drove PhantomTrace through the macOS Accessibility API and recorded the demo clips: Finder's own eject failure, then one continuous take from the Quick Action through Egress Shells, Graceful Request and Eject. The tools are in the repository (`Scripts/demo/ax-drive.swift`, `Scripts/demo/record-flow.sh`, `demo/CLIPS.md`). While doing this Kiro found two real bugs. The app dropped `StageOutcome.manual`, so a shell that could not be sent `cd ~` got no on-screen instruction (Requirement 7.5). Fixing that exposed a second, older bug: the stage results list had always collapsed to 0 pt, so failed actions (Requirement 14.5) were never visible. Both are fixed and were checked on screen.

## Limits

- MCP: not used by the project. The repository configures no MCP server.
- The `safety-reviewer` agent itself has not been run on a real diff; only its prompt was dry-run by a general sub-agent. The 2026-11-15 security review was done by Kiro directly, not by that agent.
- `lint-on-save` was demonstrated by running its script, not captured from an IDE save event. `kiro-gitignore-guard` stayed silent in every run, which is the passing case; its blocking case was not demonstrated.
- The hook transcripts above are deliberate demonstrations. No hook failure that happened by accident during the build was recorded, so none is claimed.
- No side-by-side comparison with vibe coding, or of Kiro output with and without a steering file, was recorded.
- The real-capture escape gap (`\n` and similar) is a spec gap that is documented and not yet fixed.
