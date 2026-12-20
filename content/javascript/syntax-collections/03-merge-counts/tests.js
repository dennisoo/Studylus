function run(mod, testCase) {
  testCase("mergeCounts({ a: 2, b: 1 }, { b: 3, c: 4 })", () => mod.mergeCounts({ a: 2, b: 1 }, { b: 3, c: 4 }), { a: 2, b: 4, c: 4 });
  testCase("mergeCounts({}, {})", () => mod.mergeCounts({}, {}), {});
  testCase("does not mutate inputs", () => {
    const x = { k: 1 };
    const y = { k: 2 };
    const res = mod.mergeCounts(x, y);
    return [x.k, y.k, res.k];
  }, [1, 2, 3]);
}
