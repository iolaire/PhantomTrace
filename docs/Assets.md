# Assets: Provenance and Licenses

Record of every non-code asset in this repository: where it came from, who made it, and the terms it is used under. The Kiroween 2026 Rules require submissions to be original work, owned by the entrant, and free of unauthorized third-party material. See [Hackathon/Rules.md](Hackathon/Rules.md) (Intellectual Property) and [SubmissionChecklist.md](SubmissionChecklist.md).

All owner-supplied facts were recorded by 2026-11-12. These are owner statements and have not been independently verified.

## Images

### How they were made

- All look-and-feel images were generated with Google Gemini (image generation).
- The prompts adapt the prompt system from the owner's 2025 entry, West of Haunted House: a dark-fantasy woodcut pen-and-ink style with crosshatching, applied to a Mac OS 9 / System 7 Platinum window, an app icon, and a cloaked ghost mascot with a violet aura and an amber lantern.
- Owner statement, 2026-11-26: the look and feel, including the diagnostic portal, shackled volume with padlocks, and shattered chains and portcullis, was carried over from West of Haunted House through the image prompts. The images and all the code are new for this entry. The demo video says this in narration (scene `s04b-heritage`), for the Best Ghost of Kiroween Past Bonus Prize.
- The prompt text was drafted with an AI assistant. Only the style direction was reused. Owner statement, 2026-11-12: the only thing carried over from West of Haunted House (the 2025 entry) is an AI image prompt. That prompt was run fresh on Gemini to generate new art files for PhantomTrace. No old art files, code, or other West of Haunted House assets were used, and none are in this repository.
- Prompt templates used (the scene variables changed per image):
  - Diagnostic window scene: Platinum dialog window artifact, gothic border of SCSI cables, chains and skulls, bitmap-style title banner, 1-bit dithered crosshatched illustration, small cloaked ghost with violet aura and amber lantern. Scenes: `CANNOT PUT AWAY` (chained drive and floppy), `PHANTOM TRACE` (CRT as x-ray portal), `VOLUME RELEASED` (broken chains, open portcullis).
  - App icon / badge: circular or squircle emblem, same style, with a text-free minimal variant for small sizes.
  - Negative prompt: photorealistic, 3D render, glossy glassmorphism, modern macOS squircle gradients, anime, cyberpunk, rainbow neon, Helvetica, lens flare, flat corporate vector art.
- Generation date: 2026-11-11. Model: Gemini 3.8 Flash. Account: a personal gmail.com account owned by the project owner, with a Google AI Pro plan (the address is deliberately not recorded, for privacy). All owner-supplied, not independently verified.

### Provenance and license statement (owner-supplied)

Recorded 2026-11-11 from facts the project owner gave, for task 19.1. Nothing here was independently verified.

| Field | Value |
|---|---|
| Provenance | AI-generated using Google Gemini |
| Author / prompting | The project owner wrote the prompts and directed the generation. No individual is named here |
| License | None stated by the owner. The owner states that no license is needed for this art. No license or legal claim is made in this file beyond that statement |
| Generation date, Gemini model/version, account | Generated 2026-11-11 with Gemini 3.8 Flash, on the owner's personal gmail.com account with a Google AI Pro plan (address not recorded, for privacy). Owner-supplied |
| Kiro ghost side-by-side result | Owner states OK / distinct, 2026-11-11 (owner-supplied, not verified; see Ghost mascot) |

Note: this is the owner's statement, not legal advice or a legal conclusion. The Google terms summarized below still apply to the Gemini output.

### Terms

- Google has no art-specific terms. Since 2024-05-22 the main [Google Terms of Service](https://policies.google.com/terms) cover generative AI, and the older [Generative AI Additional Terms](https://policies.google.com/terms/generative-ai) no longer apply to consumers. The [Generative AI Prohibited Use Policy](https://policies.google.com/terms/generative-ai/use-policy) also applies. Read on 2026-11-11: the Terms of Service version effective 2026-07-30 and the Prohibited Use Policy last modified 2024-12-17.
- What those terms say that matters here (summarized, not quoted):
  - In "Content in Google services": for services that let you generate original content, Google does not claim ownership of that content.
  - Users must respect others' intellectual property rights, and may not use the services to violate anyone's legal rights.
  - Users may not mislead others into thinking generative AI content was created by a human. This file and the README disclose that the images are AI-generated.
  - Users may not use AI-generated content from the services to develop machine learning models. These images are not used for that.
  - Google provides the services "as is" and disclaims warranties, including non-infringement. Google does not promise that an output is free of third-party rights, so the risk of a lookalike (for example the Kiro ghost) stays with the user.
- The terms in force when each image was generated may differ from the version above. Owner statement, 2026-11-12: there are no terms limiting the use of the Gemini-generated art for this project, and no service-specific terms applied. Not independently verified.
- Copyright in AI-generated images is legally unsettled in many jurisdictions. The project owner does not claim more than the rights Google's terms grant, and does not claim exclusive copyright over the generated images. The MIT license in `LICENSE` covers the source code; it is not a statement about the generated images.
- Gemini images may carry an invisible provenance watermark (SynthID). It is not removed, and the project does not hide that the art is AI-generated (owner decision, 2026-11-12). The README and this file disclose it.

### Files

| Asset | Path | Source | Author | License / terms | Edits | Status |
|---|---|---|---|---|---|---|
| Composed mockups (3): phantom trace, cannot put away, volume released | `LookAndFeel/original/composed/` | Google Gemini | Generated by the project owner via prompt | Google Gemini terms (see above) | None | Reference only, not shipped in the app |
| Base images (8): window frame, CRT portal, shackled volume and padlocks, shattered chains and portcullis, ghost in 4 poses | `LookAndFeel/original/base-images/` | Google Gemini | Generated by the project owner via prompt | Google Gemini terms (see above) | None | Source for the app sprites |
| Transparent PNGs derived from the base images | `LookAndFeel/use/` | Derived from base images | Project owner | Same as the base images | Background removed with `Scripts/make-transparent-pngs.py` (see D-011 in [ProjectLog.md](ProjectLog.md)) | Candidates for bundling |
| Proof sheets | `LookAndFeel/proofs/` | Derived from `use/` | Project owner | Same as the base images | Composited on black and white with `Scripts/make-proof-sheets.py` | Review aid, not shipped |
| App sprites (7 images at 1x and 2x, plus the window-frame insets file) | `Sources/PhantomTraceUI/Resources/Sprites/` | Exported from `LookAndFeel/use/` by `Scripts/export-sprites.py`, checked by `Scripts/verify-sprites.sh` | Project owner (derived) | Same as the base images | Cropped and resized to 1x and 2x; `make-app.sh` copies them flat into `Contents/Resources` | Bundled in the app. Files: `window-frame`, `crt-diagnostic-portal`, `shackled-volume-and-padlocks`, `shattered-chains-and-portullis`, `ghost-looking-left-{yellow,red,green}`. Owner reported the images in place in the running app on 2026-11-12 (not independently verified; no screenshot captured yet) |
| App icon | Master `../Packaging/AppIcon.png` (1024 px, transparent), bundle icon `../Packaging/AppIcon.icns` | `LookAndFeel/original/icon/Native macOS Dock Squircle Icon.jpg`, generated with Google Gemini (per the owner); built by `Scripts/export-app-icon.py` | Project owner (prompting) | Same as the base images. No Kiro artwork | White frame and soft shadow made transparent by flood fill from the border, edge softened, centred on a 1024 canvas, iconset sizes 16 to 512 at 1x and 2x via `iconutil`. Original JPG untouched | Bundled by `make-app.sh` as `Contents/Resources/AppIcon.icns` (`CFBundleIconFile`). Not yet seen in Finder/Dock |

### Ghost mascot

The ghost and its color palette are Kiro-inspired (owner statement, 2026-11-12). The ghost is an original character. It is not the Kiro ghost, and it is not a copy or a recolor of it. It shares the general idea of a friendly ghost, but the design is clearly different (cloaked, violet aura, amber lantern, woodcut crosshatch style).

- The prompts asked for "a cloaked ghost spirit" and did not name or describe the Kiro ghost.
- The project does not use the Kiro logo or the Kiro ghost artwork anywhere in the app, icon, or docs.
- The Kiro name is used only to say that the project was built with Kiro and that the mascot takes loose inspiration from it.
#### Side-by-side check (task 19.2)

- **Owner's comparison (owner-supplied, not verified by the assistant):** on 2026-11-11 the project owner compared the Ghost_Mascot against the official Kiro ghost side by side and judged it OK / distinct. The assistant did not see the official Kiro ghost and did not do any visual comparison. This is the owner's judgment, not a legal conclusion.
- **Repo check by the assistant (2026-11-11):** a filename and text search of `Sources/PhantomTraceUI/Resources` and `Packaging` (19 files in total: 15 sprite files, including the 6 ghost PNGs, plus the Info.plist template, entitlements file, and the Quick Action workflow's `Info.plist` and `document.wflow`).
  - No file name contains "kiro" (0 matches).
  - No file content contains "kiro", case-insensitive (0 matches).
  - No `.svg`, `.icns` or `.pdf` files exist there (0 matches).
  - The only ghost artwork there is the six `ghost-looking-left-{yellow,red,green}` PNGs (1x and 2x), which are the owner's Gemini-generated mascot (see Files).
  - Limits: this search cannot tell whether an image looks like Kiro artwork, because the pixels were not compared with the official logo. Other directories (`LookAndFeel/`, `docs/`) were not part of this check.
- If any pose is later judged too close, regenerate or replace it.

## Fonts

| Font | Use | Bundled? | License / terms | Status |
|---|---|---|---|---|
| Monaco | Lock table cells | No. Loaded by name from the system (`NSFont(name: "Monaco", ...)`) | Apple system font, used as installed on the user's Mac. The font file is not copied into this repository or the app bundle | Implemented in `FontProvider` (Monaco, then Menlo, then the system monospaced font) |
| Title_Font | Window titles | No. No font is bundled | Decision (owner, task 19.3): use the system font fallback (Apple system font via AppKit). No font file or license to record | Decided |
| Apple system font (SF) | Fallback UI text | No. System API only | Apple system font, used via AppKit | Implemented (title fallback is the bold system font) |

Rules for fonts:

- Never commit or bundle Apple font files (Monaco, Menlo, SF, Chicago) in this repository or the app.
- Referencing an installed system font by name at runtime is allowed.
- Any bundled font needs its license file stored next to the font and a row in the table above.

## Code and dependencies

Runtime third-party dependencies: none (see [ProjectLog.md](ProjectLog.md), Tools). Development-only tools are listed there.

## Open items before submission

- [x] Fill in each **To confirm** field above (closed 2026-11-12): provenance, author, and license statement; West of Haunted House check (prompt reused fresh on Gemini, no old files); generation date 2026-11-11; Gemini 3.8 Flash on the owner's Google AI Pro account; no terms limiting use of the art.
- [x] Read and record Google's current terms for Gemini output (done 2026-11-11, see Terms). Owner confirmed on 2026-11-12 that no service-specific terms limit use.
- [x] Do a side-by-side check of the ghost against the official Kiro ghost and record the result (owner's check 2026-11-11: OK / distinct, owner-supplied; repo search found no Kiro logo or ghost artwork in bundled resources or packaging, see Ghost mascot).
- [x] Title font: owner chose the system font fallback; nothing bundled (task 19.3).
- [x] App icon row added (task 19.3).
- [ ] Re-check this file when any asset is added, replaced, or bundled.
