function run(mod, testCase) {
  testCase("invertObject({ a: '1', b: '2' })", () => mod.invertObject({ a: "1", b: "2" }), { "1": "a", "2": "b" });
  testCase("invertObject({})", () => mod.invertObject({}), {});
  testCase("invertObject({ x: 'same', y: 'same' })", () => mod.invertObject({ x: "same", y: "same" }), { same: "y" });
}
