import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Lavender Dusk (Libre-inspired, original - not YSL's formula)",
  "One 10.00g bottle; 0.01g scale, glass vial. (10% = pre-diluted in alcohol; use as listed, not neat.)",
  "Top: lavender EO 0.35g, mandarin EO 0.25g, blackcurrant bud absolute (10% dil.) 0.10g, petitgrain EO 0.15g",
  "Heart: lavender absolute (10%) 0.20g, orange blossom absolute (10%) 0.25g, jasmine absolute (10%) 0.20g",
  "Base: white musk oil 0.15g, vanilla absolute (10%) 0.10g, cedarwood EO 0.05g, ambroxan (ambergris accord, 10%) 0.20g",
  "Perfumer's alcohol 8.00g (total 10.00g).",
  "1. Add base, heart, then top; swirl each layer.",
  "2. Add alcohol, cap, shake 1 minute.",
  "3. Macerate dark/cool 2 weeks, shake daily; rest 2 days, filter if cloudy, bottle.",
  "Safety: patch-test inner elbow 24h; stop if irritated; keep from flame/eyes.",
].join("\n") + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
