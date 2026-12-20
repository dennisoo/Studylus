function run(mod, testCase) {
  testCase(
    "activeHandles([{ handle: 'Zed', active: true }, { handle: 'Amy', active: false }, { handle: 'bob', active: true }])",
    () => mod.activeHandles([{ handle: "Zed", active: true }, { handle: "Amy", active: false }, { handle: "bob", active: true }]),
    ["bob", "zed"]
  );
  testCase("activeHandles([])", () => mod.activeHandles([]), []);
  testCase("activeHandles([{ handle: 'Ada', active: true }])", () => mod.activeHandles([{ handle: "Ada", active: true }]), ["ada"]);
}
