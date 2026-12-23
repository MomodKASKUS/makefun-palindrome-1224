// Longest palindromic substring length per input line, Manacher O(n).
import { readFileSync } from "node:fs";
function longest(s: string): number {
  if (s.length <= 1) return s.length;
  const a = ["#", ...[...s].flatMap((c) => [c, "#"])];
  const n = a.length, p = new Int32Array(n);
  let center = 0, right = 0, best = 0;
  for (let i = 0; i < n; i++) {
    p[i] = i < right ? Math.min(right - i, p[2 * center - i]) : 0;
    while (i - p[i] - 1 >= 0 && i + p[i] + 1 < n && a[i - p[i] - 1] === a[i + p[i] + 1]) p[i]++;
    if (i + p[i] > right) { center = i; right = i + p[i]; }
    if (p[i] > best) best = p[i];
  }
  return best;
}
const raw = readFileSync(0, "utf8").replace(/\r\n?/g, "\n");
const input = raw.endsWith("\n") ? raw.slice(0, -1) : raw;
if (raw.length > 0) console.log(input.split("\n").map(longest).join("\n"));
