function cost(n, input, output, ip, op, hosting = 0) {
  return (n * (input * ip + output * op)) / 1e6 + hosting;
}
function simulate(routed, cache, trim) {
  const share = routed / 100,
    miss = 1 - cache / 100;
  const dollars =
    miss *
    ((1 - share) * cost(1e6, 1000 - trim, 200, 2, 5) +
      share * cost(1e6, 1000 - trim, 200, 0.1, 0.5));
  const quality =
    99 -
    Math.max(0, routed - 80) * 0.35 -
    Math.max(0, cache - 20) * 0.3 -
    Math.max(0, trim - 300) * 0.02 -
    share * 2;
  return { dollars, quality, passed: dollars < 800 && quality >= 97 };
}
function rank(q, lines) {
  const words = (s) => new Set(s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
  return lines
    .map((line) => ({
      line,
      score: [...words(line)].filter((w) => words(q).has(w)).length,
    }))
    .filter((x) => x.score)
    .sort((a, b) => b.score - a.score);
}
if (typeof module !== "undefined") module.exports = { cost, simulate, rank };
