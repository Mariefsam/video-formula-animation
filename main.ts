// Video-formula bounty entry: writes the locked Milo animation formula to /output/entry.txt.
// Deterministic: constant text, stdlib only, no network, no clock, no randomness.
// The formula text is 992 ASCII chars (gate: 1-1000 UTF-8 chars), written with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "MILO FORMULA (rerun tomorrow):",
  "CHAR (verbatim): Milo, small orange tabby cat, big green eyes, blue knitted scarf. Seed 42. Ref milo.png (face+scarf).",
  "LOOK: 9:16 720x1280 24fps, Pixar-style 3D, warm light. Motion: slow push-in 1.00-1.05, no fast pans.",
  "SOUND: 1 voice/char, rain -18dB, piano 60bpm, meow 1 sample reused.",
  "TEMPLATE: [8s 9:16] scene. CHAR sheet. SCENE place/time/light. BEATS 0-3s/3-8s. CAM shot+move. SFX ambient+music. NO morphing, drift, extra chars, text.",
  "FLOW: lock sheet+seed+ref, 3 prompts, stills+HyperFrames>MP4, check vs S1, mix, export.",
  "S1: Milo walks alone in rain, lantern unlit. 0-3s in, 3-8s lantern swings. Push-in. Rain+piano.",
  "S2: lantern lights warm gold, rain turns sparkles. 0-3s glow grows, 3-8s sparkles rise. Tilt up. Rain fades, piano swells.",
  "S3: Milo shares light with friends under one big umbrella. 0-3s gather, 3-8s smile in gold light. Wide pull-out. Meow+piano.",
  "CARRY: S2/S3 from prior last frame, same sheet+seed+ref, re-check face+scarf pre-export.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");

// Self-check: the gate accepts 1-1000 UTF-8 chars. Fail loudly instead of
// silently writing an entry the gate would refuse.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`formula is ${FORMULA.length} chars, outside the 1-1000 gate`);
}
