function run(mod, testCase) {
  testCase("parcel([4, 0, 3, 0, 0])", () => mod.parcel([4, 0, 3, 0, 0]), [1, 0]);
  testCase("parcel([4, 0, 4, 0, 2])", () => mod.parcel([4, 0, 4, 0, 2]), [1, 2]);
  testCase("parcel([0, -1, 0])", () => mod.parcel([0, -1, 0]), [0, 0]);
  testCase("parcel([4, 0, 3, 0])", () => mod.parcel([4, 0, 3, 0]), [0, 3]);
  testCase("parcel([2, 0, -1, 3, 0, 0])", () => mod.parcel([2, 0, -1, 3, 0, 0]), [1, 0]);
  testCase("parcel([])", () => mod.parcel([]), [0, 0]);
  testCase("parcel([1, 0, 2, 0, 3, 0, 0])", () => mod.parcel([1, 0, 2, 0, 3, 0, 0]), [2, 0]);
}
