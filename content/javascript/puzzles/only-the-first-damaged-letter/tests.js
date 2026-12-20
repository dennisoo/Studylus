function run(mod, testCase) {
  testCase("damagedFields(\"ax.abx.a...\", \"ab\")", () => mod.damagedFields("ax.abx.a...", "ab"), [0, 1]);
  testCase("damagedFields(\"b.bbb.ab\", \"ab\")", () => mod.damagedFields("b.bbb.ab", "ab"), [0]);
  testCase("damagedFields(\"\", \"seal\")", () => mod.damagedFields("", "seal"), []);
  testCase("damagedFields(\".x.\", \"a\")", () => mod.damagedFields(".x.", "a"), [1]);
  testCase("damagedFields(\"aba.bbb\", \"ab\")", () => mod.damagedFields("aba.bbb", "ab"), []);
  testCase("damagedFields(\"xxx.yx\", \"x\")", () => mod.damagedFields("xxx.yx", "x"), [1]);
  testCase("damagedFields(\"aac.ba.ba\", \"aaa\")", () => mod.damagedFields("aac.ba.ba", "aaa"), [0, 1, 2]);
}
