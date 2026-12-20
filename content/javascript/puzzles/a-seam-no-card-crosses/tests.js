function run(mod, testCase) {
  testCase("cleanSeam([[1, 3], [3, 6]], [2, 6, 3])", () => mod.cleanSeam([[1, 3], [3, 6]], [2, 6, 3]), 3);
  testCase("cleanSeam([[0, 1], [2, 3]], [1, 2])", () => mod.cleanSeam([[0, 1], [2, 3]], [1, 2]), -1);
  testCase("cleanSeam([], [0])", () => mod.cleanSeam([], [0]), -1);
  testCase("cleanSeam([[0, 1], [1, 2], [0, 2]], [1])", () => mod.cleanSeam([[0, 1], [1, 2], [0, 2]], [1]), -1);
  testCase("cleanSeam([[0, 1], [1, 2], [0, 1], [1, 2]], [1])", () => mod.cleanSeam([[0, 1], [1, 2], [0, 1], [1, 2]], [1]), 1);
  testCase("cleanSeam([[0, 1], [1, 2], [2, 3]], [2, 1])", () => mod.cleanSeam([[0, 1], [1, 2], [2, 3]], [2, 1]), 2);
  testCase("cleanSeam([[4, 9], [9, 14]], [])", () => mod.cleanSeam([[4, 9], [9, 14]], []), -1);
}
