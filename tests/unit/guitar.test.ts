import assert from "node:assert/strict";
import test from "node:test";
import {
  IN_TUNE_CENTS,
  TUNINGS,
  TUNING_NAMES,
  centsBetween,
  closestStringIndex,
  isInstrument,
  isTuningName,
} from "../../lib/guitar.ts";

test("every tuning has six strings numbered 6 down to 1", () => {
  for (const [name, targets] of Object.entries(TUNINGS)) {
    assert.equal(targets.length, 6, `${name} should have six strings`);
    assert.deepEqual(
      targets.map((target) => target.label),
      [6, 5, 4, 3, 2, 1],
      `${name} should run thickest to thinnest`,
    );
  }
});

test("every tuning rises in pitch from the thickest string", () => {
  for (const [name, targets] of Object.entries(TUNINGS)) {
    for (let i = 1; i < targets.length; i++) {
      assert.ok(
        targets[i].frequency > targets[i - 1].frequency,
        `${name} string ${targets[i].label} should be higher than string ${targets[i - 1].label}`,
      );
    }
  }
});

test("Drop D only lowers the sixth string", () => {
  const standard = TUNINGS.Standard;
  const dropD = TUNINGS["Drop D"];

  assert.equal(dropD[0].note, "D");
  assert.ok(
    Math.abs(centsBetween(dropD[0].frequency, standard[0].frequency) + 200) < 2,
    "the sixth string should drop a whole tone",
  );
  assert.deepEqual(dropD.slice(1), standard.slice(1));
});

test("half step down lowers every string by a semitone", () => {
  TUNINGS["Half step down"].forEach((target, index) => {
    const standard = TUNINGS.Standard[index];
    assert.ok(
      Math.abs(centsBetween(target.frequency, standard.frequency) + 100) < 2,
      `string ${target.label} should be 100 cents below standard`,
    );
  });
});

test("cents are signed: flat is negative, sharp is positive", () => {
  assert.ok(centsBetween(108, 110) < 0);
  assert.ok(centsBetween(112, 110) > 0);
  assert.equal(centsBetween(110, 110), 0);
});

test("a string within the in-tune window is treated as tuned", () => {
  // Four cents sharp of A2 is the edge of the accepted window.
  const fourCentsSharp = 110 * 2 ** (IN_TUNE_CENTS / 1200);
  assert.ok(Math.round(centsBetween(fourCentsSharp, 110)) <= IN_TUNE_CENTS);
});

test("picks the nearest string for a detected frequency", () => {
  const standard = TUNINGS.Standard;

  assert.equal(closestStringIndex(82.4, standard), 0, "low E");
  assert.equal(closestStringIndex(330, standard), 5, "high E");
  assert.equal(closestStringIndex(200, standard), 3, "slightly sharp G");
  assert.equal(closestStringIndex(null, standard), null);
  assert.equal(closestStringIndex(110, []), null);
});

test("type guards reject unknown values", () => {
  assert.ok(isTuningName("Standard"));
  assert.ok(!isTuningName("Open G"));
  assert.ok(!isTuningName(null));
  assert.ok(!isTuningName("toString"));

  assert.ok(isInstrument("electric"));
  assert.ok(!isInstrument("ukulele"));
  assert.ok(!isInstrument(undefined));
});

test("tuning names match the tuning table", () => {
  assert.deepEqual(TUNING_NAMES, Object.keys(TUNINGS));
});
