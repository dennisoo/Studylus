function run(mod, testCase) {
  testCase("unlikeSeam([1, 2, 3, 4])", () => mod.unlikeSeam([1, 2, 3, 4]), [2, -1]);
  testCase("unlikeSeam([8, 1, 1, 2, 0])", () => mod.unlikeSeam([8, 1, 1, 2, 0]), [3, 0]);
  testCase("unlikeSeam([])", () => mod.unlikeSeam([]), []);
  testCase("unlikeSeam([1, 2, 2, 1])", () => mod.unlikeSeam([1, 2, 2, 1]), []);
  testCase("unlikeSeam([9, 1, 4, 0])", () => mod.unlikeSeam([9, 1, 4, 0]), [2, 1]);
  testCase("unlikeSeam([-4, 3, -2, 1])", () => mod.unlikeSeam([-4, 3, -2, 1]), [2, 0]);
  testCase("unlikeSeam([1, 3, 3, 3, 8, 2])", () => mod.unlikeSeam([1, 3, 3, 3, 8, 2]), [4, -1]);
}
