import test from "node:test";
import assert from "node:assert/strict";
import { LEVELS, GROVES } from "../game/data/levels-data.js";
import { validateGraft, previewOperation } from "../game/src/rules.js";
import { DICTIONARY, DICTIONARY_SIZE, isOrchardWord } from "../game/src/dictionary.js";
import { starsFor, levelScore, graftPoints } from "../game/src/scoring.js";
import { endlessRound } from "../game/src/endless.js";
import { nextHint } from "../game/src/hints.js";

test("dictionary has at least 700 words of 3-8 letters", () => {
  assert.ok(DICTIONARY_SIZE >= 700, `size ${DICTIONARY_SIZE}`);
  for (const word of DICTIONARY) {
    assert.match(word, /^[A-Z]{3,8}$/);
  }
});

test("campaign shape: 12 levels, 3 groves, rising difficulty", () => {
  assert.equal(LEVELS.length, 12);
  assert.equal(GROVES.length, 3);
  for (const grove of [0, 1, 2]) {
    assert.equal(LEVELS.filter((l) => l.grove === grove).length, 4);
  }
  assert.equal(LEVELS[0].thorn, null);
  assert.ok(LEVELS.slice(4).every((l) => l.thorn));
});

test("every level route is valid graft by graft and ends at target", () => {
  for (const level of LEVELS) {
    assert.equal(level.route[0], level.seed, `level ${level.id} seed`);
    assert.equal(level.route[level.route.length - 1], level.target, `level ${level.id} target`);
    assert.equal(level.route.length - 1, level.par, `level ${level.id} par equals route grafts`);
    assert.ok(level.budget >= level.par, `level ${level.id} budget covers par`);
    const history = [level.seed];
    for (let i = 1; i < level.route.length; i++) {
      const word = level.route[i];
      assert.ok(isOrchardWord(word), `level ${level.id}: ${word} in dictionary`);
      const result = validateGraft(history[history.length - 1], word, history, level.thorn);
      assert.ok(result.ok, `level ${level.id}: ${history[history.length - 1]} -> ${word}: ${result.detail || ""}`);
      history.push(word);
    }
  }
});

test("illegal grafts are rejected with the right reason", () => {
  assert.equal(validateGraft("CAT", "CAT", ["CAT"], null).reason, "same");
  assert.equal(validateGraft("CAT", "DOG", ["CAT"], null).reason, "two-changes");
  assert.equal(validateGraft("CAT", "CATS", ["CAT", "CATS"], null).reason, "repeat");
  assert.equal(validateGraft("CAT", "CAZ", ["CAT"], null).reason, "dictionary");
  assert.equal(validateGraft("CAT", "C4T", ["CAT"], null).reason, "letters");
  assert.equal(validateGraft("CAT", "", ["CAT"], null).reason, "empty");
  // Inserting in the middle is not a legal graft shape.
  assert.equal(validateGraft("CAT", "CART", ["CAT"], null).reason, "two-changes");
});

test("thorn letter cannot be grafted in, but pruning it is fine", () => {
  const swap = validateGraft("EAR", "TAR", ["EAR"], "T");
  assert.equal(swap.ok, false);
  assert.equal(swap.reason, "thorn");
  assert.match(swap.detail, /Thorn letter T/);
  const add = validateGraft("EAR", "TEAR", ["EAR"], "T");
  assert.equal(add.reason, "thorn");
  // Pruning a thorn letter away is allowed.
  assert.ok(validateGraft("TEAR", "EAR", ["TEAR"], "T").ok);
});

test("operation labels name the exact change", () => {
  assert.equal(previewOperation("BEAR", "BEARS").label, "+S at the end");
  assert.equal(previewOperation("EAR", "PEAR").label, "+P at the front");
  assert.equal(previewOperation("HEAR", "BEAR").label, "H→B at position 1");
  assert.equal(previewOperation("BLOOM", "LOOM").label, "prune B from the front");
  assert.equal(previewOperation("HEARD", "HEAR").label, "prune D from the end");
});

test("stars and score reward efficiency", () => {
  assert.equal(starsFor({ graftsUsed: 3, par: 3, hintsUsed: 0 }), 3);
  assert.equal(starsFor({ graftsUsed: 4, par: 3, hintsUsed: 0 }), 2);
  assert.equal(starsFor({ graftsUsed: 3, par: 3, hintsUsed: 1 }), 2);
  assert.equal(starsFor({ graftsUsed: 6, par: 3, hintsUsed: 2 }), 1);
  const efficient = levelScore({ graftsUsed: 3, par: 3, budget: 5, hintsUsed: 0, undosUsed: 0 });
  const wasteful = levelScore({ graftsUsed: 5, par: 3, budget: 5, hintsUsed: 2, undosUsed: 1 });
  assert.ok(efficient > wasteful);
  assert.ok(graftPoints({ kind: "swap" }, "BEAR") > 0);
});

test("endless vine is deterministic for the same seed", () => {
  const a = endlessRound(20261203, 0);
  const b = endlessRound(20261203, 0);
  assert.deepEqual(a, b);
  const c = endlessRound(20261203, 1);
  assert.notDeepEqual(
    { seed: a.seed, target: a.target, thorn: a.thorn },
    { seed: c.seed, target: c.target, thorn: c.thorn }
  );
  for (let round = 0; round < 24; round++) {
    const r = endlessRound(42, round);
    assert.equal(r.budget, r.par + 1, "tighter budget");
    const history = [r.seed];
    for (let i = 1; i < r.route.length; i++) {
      const result = validateGraft(history[history.length - 1], r.route[i], history, r.thorn);
      assert.ok(result.ok, `round ${round} route step ${r.route[i]}: ${result.detail || ""}`);
      history.push(r.route[i]);
    }
  }
});

test("hint follows the guaranteed route", () => {
  const level = LEVELS[6];
  const state = { vine: ["HEART", "HEARD"], level };
  const hint = nextHint(state);
  assert.equal(hint.word, "HEAR");
  assert.equal(hint.source, "route");
});
