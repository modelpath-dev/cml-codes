# Engineering journal

## Scope and design

The existing portfolio now has a CV homepage, a journal spanning all the user’s work, five series archives, a gripper experiment article, and a companion hardware reference. The series are Voice AI, Local AI, ML systems, Open source, and Robotics. Only the two actual gripper articles appear as posts; other series state that they have no posts yet and link to existing work. Shared post metadata and reusable article components support future entries. Existing career facts, projects, contribution records, social links, and resume PDF are reused. The requested profile line is reproduced verbatim beneath the name.

Two directions were explored: an editorial journal with room for experiment footage, and a denser research archive. The editorial approach was selected for recruiter readability. The design uses Geist, a restrained blue accent, neutral surfaces, a shared text navigation, and actual MuJoCo frames. No generated images or invented projects/hobbies were added.

The applied guidance was pstack's `principle-exhaust-the-design-space`, Damir Sokolovsky's [Unslop](https://heydamir.design/unslop) (CC BY 4.0), and pstack's `deslop`. The installed skill named `noslop` was not found. The user had already requested implementation and given the design direction, so a separate design approval pause was not needed.

## Evidence and limits

The experiment assets come from the local `physical-ai/voice-gripper` project developed in this conversation. The archive includes the Python source, locked dependencies, six standalone MuJoCo scenes, tests, textures, and recordings. Its hardware reference was expanded with a bring-up sequence, software-adapter requirements, and validation gaps. Internal SHA256SUMS were regenerated after packaging.

- Engine: MuJoCo 4.2.0; timestep 2 ms.
- Shapes: cube, sphere, cylinder, capsule, wedge, hexagonal prism.
- Conditions: 10 g mass, 20 mm nominal width, friction 0.8, jaw torque cap 0.008 N·m, lift target 60 mm.
- Placements: center, ±1 mm X, ±1 mm Y; 30 deterministic trials total.
- Full-hold criterion: at every timestep of the 2-second hold, COM rise >35 mm, within 10 mm of the fixture, and both pads touching.
- Cube, sphere, capsule: 5/5 held each. Cylinder, wedge, hexagonal prism: 0/5 each.
- No physical build, live microphone evaluation, or real-world success-rate claim.

The voice recording uses synthesized test speech through actual local ASR. The captions are timed from the source WAV durations and recorded ASR latencies. The shape recording is silent and uses typed commands through the same controller. Hardware is explicitly a candidate reference, not a fabrication-ready blueprint: mount drawings, measured linkage/pulse limits, a tested serial/firmware adapter, and physical validation remain unfinished.

## Files and maintenance

The webpage chart derives from `public/experiments/voice-gripper/shape-results.json`. The CSV contains a compact row for every JSON trial. When rerunning the simulation, update the JSON, CSV, recordings, text results, source archive, and its checksums together.

`wiring.svg` is an authored connection diagram. It documents common ground, separate motor power, and D9 through a 1 kΩ resistor. It is not a harness layout or a drawing of the kit's mounting geometry.

## Verification

- Production build and TypeScript check: `npm run build`.
- Core routes inspected: CV, blog, experiment, build notes, existing printable resume. Series routes are generated from the shared registry.
- Browser checks: internal navigation/anchors, downloadable media and files, actual playback of both videos, three loaded speech caption cues, narrow-screen layouts, and theme switching.
- Source archive extracted to a fresh temporary directory; all eight included physics/controller checks passed using the installed simulation environment.
- No dependencies added; no production deployment or merge performed.

## Review workflow

The repository initially had only `main`. With explicit user approval, `stage` was created at unchanged commit `783596ed37173ad70074586dfc1482404061af37`. Implementation branch: `feat/engineering-journal`, based on `origin/stage`. The implementation PR targets `stage`; promotion to `main` is separate and requires human merge approval.

## Final UI checks and screenshots

The production build includes all five statically generated series pages. Valid series return 200; an unknown series returns 404. CV PDF, video, ZIP, JSON, CSV, Markdown, and SVG downloads returned 200. Both MP4s played; all three caption cues loaded. At 320 px, the CV, blog, both articles, populated series, and empty series had no document overflow. Dark mode persisted across navigation; the prior theme preference was restored after the check.

Screenshots of the final production build:

- [CV homepage](screenshots/01-cv.png)
- [Blog index](screenshots/02-blog.png)
- [Five-series directory](screenshots/03-series.png)
- [Experiment article](screenshots/04-experiment.png)
- [Measured results and video](screenshots/05-results.png)
- [Hardware connection diagram](screenshots/06-hardware.png)
- [Mobile blog](screenshots/07-mobile.png)
- [Dark-mode series archive](screenshots/08-dark.png)
