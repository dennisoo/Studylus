function run(mod, testCase) {
  testCase("(() => { let c = 0; const f = once((x) => { c++; return x * 2; }); return [f(3), f(9), c]; })()", () => {
    let c = 0;
    const f = mod.once((x) => { c++; return x * 2; });
    return [f(3), f(9), c];
  }, [6, 6, 1]);
  testCase("caches undefined return", () => {
    let calls = 0;
    const f = mod.once(() => { calls++; });
    f();
    f();
    return calls;
  }, 1);
}
