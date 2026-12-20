function run(mod, testCase) {
  testCase("regrips(3, [2,1,-1,2,-3])", () => mod.regrips(3, [2,1,-1,2,-3]), [3]);
  testCase("regrips(2, [-2,-1,-2,2])", () => mod.regrips(2, [-2,-1,-2,2]), [1,2]);
  testCase("regrips(0, [0,0])", () => mod.regrips(0, [0,0]), []);
  testCase("regrips(5, [])", () => mod.regrips(5, []), []);
  testCase("regrips(2, [2,2,2])", () => mod.regrips(2, [2,2,2]), [1,2]);
  testCase("regrips(4, [4,-4,-4,4])", () => mod.regrips(4, [4,-4,-4,4]), []);
  testCase("regrips(3, [-3,1,3,3])", () => mod.regrips(3, [-3,1,3,3]), [3]);
}
