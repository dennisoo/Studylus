function run(mod, testCase) {
  testCase("bucketTrips(5, 4, 3, [4,-4])", () => mod.bucketTrips(5, 4, 3, [4,-4]), 5);
  testCase("bucketTrips(4, 3, 0, [2,-1,1])", () => mod.bucketTrips(4, 3, 0, [2,-1,1]), 4);
  testCase("bucketTrips(0, 0, 0, [1,-1])", () => mod.bucketTrips(0, 0, 0, [1,-1]), 0);
  testCase("bucketTrips(4, 4, 4, [-3,1])", () => mod.bucketTrips(4, 4, 4, [-3,1]), 0);
  testCase("bucketTrips(9, 0, 3, [-8,2,0])", () => mod.bucketTrips(9, 0, 3, [-8,2,0]), 5);
  testCase("bucketTrips(5, 2, 2, [])", () => mod.bucketTrips(5, 2, 2, []), 0);
}
