function run(mod, testCase) {
  testCase("chooseTrim(10, 8, [[6, 5], [4, 4], [3, 5]])", () => mod.chooseTrim(10, 8, [[6, 5], [4, 4], [3, 5]]), 1);
  testCase("chooseTrim(4, 6, [])", () => mod.chooseTrim(4, 6, []), -1);
  testCase("chooseTrim(9, 9, [[10, 10], [4, 4]])", () => mod.chooseTrim(9, 9, [[10, 10], [4, 4]]), 0);
  testCase("chooseTrim(0, 0, [[7, 3], [1, 1]])", () => mod.chooseTrim(0, 0, [[7, 3], [1, 1]]), 0);
  testCase("chooseTrim(5, 8, [[2, 2], [8, 1], [2, 4]])", () => mod.chooseTrim(5, 8, [[2, 2], [8, 1], [2, 4]]), 0);
}
