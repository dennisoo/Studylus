function run(mod, testCase) {
  testCase("makeGrid(2, 3, 0)", () => mod.makeGrid(2, 3, 0), [[0, 0, 0], [0, 0, 0]]);
  testCase("makeGrid(0, 2, 1)", () => mod.makeGrid(0, 2, 1), []);
  testCase("rows are independent", () => {
    const g = mod.makeGrid(2, 2, 0);
    g[0][0] = 9;
    return g;
  }, [[9, 0], [0, 0]]);
}
