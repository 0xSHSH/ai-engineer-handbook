const test = require("node:test"),
  assert = require("node:assert/strict");
const { simulate, cost, rank } = require("./engine.js");
test("base and hosting", () =>
  assert.equal(cost(1e6, 1000, 200, 2, 5, 100), 3100));
test("starting point", () => assert.equal(simulate(0, 0, 0).dollars, 3000));
test("balanced route", () => {
  const s = simulate(80, 0, 0);
  assert.ok(s.passed);
  assert.equal(Math.round(s.dollars), 760);
});
test("cheap but poor", () => assert.equal(simulate(100, 0, 0).passed, false));
test("abstain and count unique terms", () => {
  assert.deepEqual(rank("help", ["unrelated"]), []);
  assert.equal(rank("help help", ["Help! help"])[0].score, 1);
});
