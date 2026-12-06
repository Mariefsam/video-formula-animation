# Milo Formula — Best AI Video Formula for Animation

[![Best AI Video Formula for Animation](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![Rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Mariefsam/video-formula-animation/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![Reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Mariefsam/video-formula-animation/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable formula for AI animation video: prompt template, workflow, tool chain and settings that hold one character, one sound and one look across every scene — applied scene by scene to "Milo the Orange Cat and the Rain Lantern".

`main.ts` writes the formula (992 characters) to `/output/entry.txt`. Deterministic: constant text, Node stdlib only, no network, no clock, no randomness. Two runs are byte-identical.

## The formula

```text
MILO FORMULA (rerun tomorrow):
CHAR (verbatim): Milo, small orange tabby cat, big green eyes, blue knitted scarf. Seed 42. Ref milo.png (face+scarf).
LOOK: 9:16 720x1280 24fps, Pixar-style 3D, warm light. Motion: slow push-in 1.00-1.05, no fast pans.
SOUND: 1 voice/char, rain -18dB, piano 60bpm, meow 1 sample reused.
TEMPLATE: [8s 9:16] scene. CHAR sheet. SCENE place/time/light. BEATS 0-3s/3-8s. CAM shot+move. SFX ambient+music. NO morphing, drift, extra chars, text.
FLOW: lock sheet+seed+ref, 3 prompts, stills+HyperFrames>MP4, check vs S1, mix, export.
S1: Milo walks alone in rain, lantern unlit. 0-3s in, 3-8s lantern swings. Push-in. Rain+piano.
S2: lantern lights warm gold, rain turns sparkles. 0-3s glow grows, 3-8s sparkles rise. Tilt up. Rain fades, piano swells.
S3: Milo shares light with friends under one big umbrella. 0-3s gather, 3-8s smile in gold light. Wide pull-out. Meow+piano.
CARRY: S2/S3 from prior last frame, same sheet+seed+ref, re-check face+scarf pre-export.
```

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4).
