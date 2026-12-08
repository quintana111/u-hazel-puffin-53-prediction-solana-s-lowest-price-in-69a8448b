// The call names one exact low ($57.42) with a concrete reason — a sweep of the
// $58.78 range low as weak BTC and Fed hold risk-off — no range, no hedge, and a
// bold downside target, so it leads on specific number + reason and stays tight.
// Prediction: Solana's lowest price in the next 24 hours.
// Entry for the make.fun bounty u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "SOL to $57.42: sweeps $58.78 range low as weak BTC and Fed hold risk-off.";
const scriptPath = resolve(fileURLToPath(import.meta.url));

function resolveOutput(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir) return join(outDir, "entry.txt");
  const outPath = process.env.OUTPUT_PATH;
  if (outPath) return resolve(outPath);
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    if (p === scriptPath) return "/output/entry.txt";
    if (existsSync(p) && statSync(p).isDirectory()) return join(p, "entry.txt");
    return p;
  }
  return "/output/entry.txt";
}

const out = resolveOutput();
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY + "\n", "utf8");
