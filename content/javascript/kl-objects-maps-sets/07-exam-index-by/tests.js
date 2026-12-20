function run(mod, testCase) {
  testCase(
    "applyDefaults([{ name: 'Ada' }, { name: 'Lin', role: 'admin' }], { role: 'viewer', active: true })",
    () => mod.applyDefaults([{ name: "Ada" }, { name: "Lin", role: "admin" }], { role: "viewer", active: true }),
    [{ role: "viewer", active: true, name: "Ada" }, { role: "admin", active: true, name: "Lin" }]
  );
  testCase("applyDefaults([], { a: 1 })", () => mod.applyDefaults([], { a: 1 }), []);
  testCase("Input stays unchanged", () => {
    const records = [{ name: "Ada" }];
    const defaults = { role: "viewer" };
    const result = mod.applyDefaults(records, defaults);
    return [result, records, defaults];
  }, [[{ role: "viewer", name: "Ada" }], [{ name: "Ada" }], { role: "viewer" }]);
}
