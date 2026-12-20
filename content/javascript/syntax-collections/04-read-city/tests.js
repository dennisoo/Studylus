function run(mod, testCase) {
  testCase("userCity({ address: { city: 'Hamburg' } })", () => mod.userCity({ address: { city: "Hamburg" } }), "Hamburg");
  testCase("userCity({ address: null })", () => mod.userCity({ address: null }), "Unknown");
  testCase("userCity(null)", () => mod.userCity(null), "Unknown");
  testCase("userCity({ address: { city: '' } })", () => mod.userCity({ address: { city: "" } }), "Unknown");
}
