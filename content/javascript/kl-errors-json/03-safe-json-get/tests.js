function run(mod, testCase) {
  testCase('parseJsonObject(\'{"a":1}\')', () => mod.parseJsonObject('{"a":1}'), { a: 1 });
  testCase("parseJsonObject('[1, 2]')", () => mod.parseJsonObject("[1, 2]"), null);
  testCase("parseJsonObject('not json')", () => mod.parseJsonObject("not json"), null);
  testCase("parseJsonObject('null')", () => mod.parseJsonObject("null"), null);
}
