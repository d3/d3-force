import assert from "node:assert";
import {it} from "vitest";
import {forceSimulation} from "d3-force";
import {assertNodeEqual} from "./asserts.js";

it("forceSimulation() returns a simulation", () => {
  const f = forceSimulation().stop();
  assert.deepStrictEqual(Object.keys(f).sort(), [ 'alpha', 'alphaDecay', 'alphaMin', 'alphaTarget', 'find', 'force', 'nodes', 'on', 'randomSource', 'restart', 'stop', 'tick', 'velocityDecay' ]);
});

it("simulation.nodes(nodes) initializes a simulation with indices & phyllotaxis positions, 0 speed", () => {
  const f = forceSimulation().stop();
  const a = {}, b = {}, c = {};
  f.nodes([a, b, c]);
  assertNodeEqual(a, {index: 0, x: 7.0710678118654755, y: 0, vy: 0, vx: 0});
  assertNodeEqual(b, {index: 1, x: -9.03088751750192, y: 8.27303273571596, vy: 0, vx: 0});
  assertNodeEqual(c, {index: 2, x: 1.3823220809823638, y: -15.750847141167634, vy: 0, vx: 0});
});

it("simulation.nodes initializes a fixed axis even when the other position is missing", () => {
  const nodes = [{fx: 42}, {fy: -13}];
  forceSimulation(nodes).stop();
  assert.strictEqual(nodes[0].x, 42);
  assert.strictEqual(nodes[1].y, -13);
  assert.ok(Number.isFinite(nodes[0].y));
  assert.ok(Number.isFinite(nodes[1].x));
});
