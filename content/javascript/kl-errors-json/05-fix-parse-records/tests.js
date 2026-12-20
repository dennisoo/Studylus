function run(mod, testCase) {
  testCase("parseLines(['{\"ok\":true}', 'bad', '42'])", () => mod.parseLines(['{"ok":true}', "bad", "42"]), [{ ok: true }, 42]);
  testCase("parseLines(['bad'])", () => mod.parseLines(["bad"]), []);
  testCase("parseLines([])", () => mod.parseLines([]), []);
}
