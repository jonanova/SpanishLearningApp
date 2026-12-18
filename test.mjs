// node test.mjs : checks the pure logic and the six built-in chapters of index.html
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync(new URL("index.html", import.meta.url), "utf8");
const data = html.match(/<script id="data">([\s\S]*?)<\/script>/)[1];
const pure = html.match(/\/\*pure\*\/([\s\S]*?)\/\*end\*\//)[1];
const { MIXES, pieces, validMix, CHAPTERS, EASY, PLAN, judge, gapOf, exercises, tips, closest, resume, norm, grade, compare, valid, nextLevel } = new Function(`${data}${pure};return{MIXES,pieces,validMix,CHAPTERS,EASY,PLAN,judge,gapOf,exercises,tips,closest,resume,norm,grade,compare,valid,nextLevel}`)();

[...CHAPTERS, ...EASY].forEach((c, i) => {
  assert(valid(c), `chapter ${i + 1} is malformed`);
  const text = norm(c.lines.map((l) => l[1]).join(" "));
  c.quiz.forEach((q) => assert(text.includes(norm(q[3])), `chapter ${i + 1}: proof not in story: ${q[3]}`));
});
assert(!valid({ ...CHAPTERS[0], quiz: [["q", ["a", "b"], 5, "x"]] }));
assert(!valid(null));

const hits = (t, s) => compare(t, s).map((w) => w[1]);
assert.deepEqual(hits("¿Estás ahí?", "estas ahi"), [true, true]);
assert.deepEqual(hits("Me gusta mucho", "me mucho"), [true, false, true]);
assert.deepEqual(hits("Me gusta mucho", "bueno me gusta mucho"), [true, true, true]);
assert.deepEqual(hits("Me gusta", ""), [false, false]);

// Expected values from the tests of py-fsrs (tests/test_basic.py: test_review_card up to the one year limit, test_memo_state).
const run = (answers) => answers.reduce(([c, day], [r, gap]) => [grade(c, r, day + gap), day + gap], [{ es: "x" }, 0])[0];
const near = (x, y) => assert(Math.abs(x - y) < 1e-4, `${x} is not ${y}`);
const memo = run([[1, 0], [3, 0], [3, 1], [3, 3], [3, 8], [3, 21]]);
near(memo.s, 53.62691);
near(memo.d, 6.3574867);
let card = {}, day = 0;
assert.deepEqual([0, 2, 11, 46, 163].map((gap) => { card = grade(card, 3, (day += gap)); return card.due - day; }), [2, 11, 46, 163, 365]);
for (let i = 0; i < 20; i++) card = grade(card, 3, (day = card.due));
assert.equal(card.due - day, 365); // known 25 times in a row: still asked once a year
const slip = grade(card, 1, card.due);
assert.equal(slip.due, card.due); // forgotten: again today
assert(slip.s > 2 && slip.s < 30, `after one slip: ${slip.s}`); // but not back to zero
assert(grade(card, 2, card.due).s < grade(card, 3, card.due).s);
const old = grade({ es: "x", box: 4, due: 10, miss: 1 }, 3, 10); // card saved with the former fixed steps
assert(old.due - 10 > 16 && !("box" in old) && old.miss === 1);
assert.equal(grade({ box: 0, due: 10, miss: 2 }, 3, 10).due, 12);

assert.equal(nextLevel(undefined, "A1", { feel: 0.5 }), "A0"); // half understood: easier
assert.equal(nextLevel("A0", "A0", { feel: 0.1 }), "A0"); // never below the lowest
assert.equal(nextLevel("A1", "A1", { feel: 1 }), "A1"); // a feeling alone does not raise it
assert.equal(nextLevel("A1", "A1", { feel: 1, quiz: 1, cloze: 1 }), "A2");
assert.equal(nextLevel("A0", "A1", { feel: 0.5, quiz: 0.75, cloze: 0.75 }), "A1"); // back up after better answers
assert.equal(nextLevel("B1", "A1", { quiz: 1 }), "B1"); // an easy chapter done well costs nothing
assert.equal(nextLevel("B2", "B2", { quiz: 1 }), "B2");

assert.equal(EASY.length, CHAPTERS.length);
EASY.forEach((c) => {
  assert.equal(c.level, "A0");
  c.lines.forEach((l) => assert(l[1].split(" ").length <= 9, `too long for A0: ${l[1]}`));
});
const at = (...l) => l.map((level) => ({ level }));
assert.equal(closest("A0", at("A0", "B1")).level, "A0");
assert.equal(closest("A1", at("A0", "A2")).level, "A0"); // a tie goes to the easier version
assert.equal(closest("B2", at("A0", "B1")).level, "B1");

const steps = ["listen", "talk"], none = () => false;
assert.deepEqual(resume([], 6, steps, none), { ch: 1, step: "listen" });
assert.deepEqual(resume([null], 6, steps, (ch) => ch === 1), { ch: 2, step: "listen" }); // no place saved: first open step
assert.equal(resume([{ ch: 2, step: "talk", at: 1 }, { ch: 5, step: "listen", at: 2 }], 6, steps, none).ch, 5); // newer wins
assert.equal(resume([{ ch: 9, step: "talk", at: 3 }, { ch: 2, step: "talk", at: 1 }], 6, steps, none).ch, 2); // chapter is gone
assert.deepEqual(resume([], 2, steps, () => true), { ch: 2, step: "new" });

assert.equal(judge("la carta", "La carta."), "right");
assert.equal(judge("la carta", "carta"), "close");
assert.equal(judge("la carta", "el carta"), "close");
assert.equal(judge("rojo, roja", "roja"), "right");
assert.equal(judge("rojo, roja", "rojo roja"), "right");
assert.equal(judge("Hola, soy Alba, la vecina.", "Hola"), "wrong");
assert.equal(judge("la maleta", "la malta"), "close");
assert.equal(judge("es", "el"), "wrong");
assert.equal(judge("Me llamo …", "me llamo Max"), "right");
assert.equal(judge("Soy de …, pero vivo en …", "soy de Kiel pero vivo en Bonn"), "right");
assert.equal(judge("Me llamo …", "soy Max"), "wrong");
assert.equal(judge("la carta", ""), "wrong");
assert.equal(gapOf("¿Te ___ el piso? (one thing)", "¿Te gusta el piso?"), "gusta");
assert.equal(gapOf("letter", "la carta"), "");
assert.equal(PLAN.length, CHAPTERS.length);
for (const c of [...CHAPTERS, ...EASY]) for (let run = 0; run < 20; run++) {
  const list = exercises(c, Math.random);
  assert(list.length >= 13, `${c.level} ${c.title}: only ${list.length} exercises`);
  for (const q of list.filter((x) => x.k === "build")) {
    const left = [...q.tiles];
    for (const w of norm(q.es).split(" ")) { const i = left.findIndex((x) => norm(x) === w); assert(i >= 0, `tile missing: ${w}`); left.splice(i, 1); }
    assert.equal(left.length, 2);
  }
  for (const q of list.filter((x) => x.k === "gap")) assert.equal(gapOf(`${q.ask} (${q.hint})`, q.full), q.es);
}
assert.equal(tips("La radio roja", ["roja"], 0, true)[0][0], "roja"); // missed words first
for (const c of EASY) for (const l of c.lines) tips(l[1], [], 3, false);
for (const m of MIXES) {
  assert(validMix(m), `${m.title} is malformed`);
  const es = norm(pieces(m).filter((p) => p[4] === "es").map((p) => p[1]).join(" "));
  for (const w of m.words) { // every word is heard at least twice: once explained, then again
    const stem = norm(w[0]).replace(/^(el|la) /, "").replace(/(ar|o|a)$/, "");
    assert(es.split(" ").filter((x) => x.startsWith(stem)).length > 1, `${m.title}: ${w[0]} is not repeated`);
  }
  for (const p of pieces(m)) assert.equal(/[а-яё]/i.test(p[1]), p[4] === "ru", `wrong language: ${p[1]}`);
}
assert(!validMix({ ...MIXES[0], lines: MIXES[0].lines.map((l) => ({ s: [["de", "x"]] })) }));
assert(!validMix({ ...MIXES[0], quiz: [["q", ["a", "b"], 0, "not a word"], ["q", ["a", "b"], 0, "azul"]] }));
assert.deepEqual(pieces({ lines: [{ s: [["en", "Hi"], ["es", "¡…!"], ["es", "mar"]] }] }).map((p) => p[1]), ["Hi", "mar"]);
assert.equal(resume([{ ch: 1, step: "mix", at: 1 }], 6, ["listen"], () => false).step, "mix");
console.log("ok");
