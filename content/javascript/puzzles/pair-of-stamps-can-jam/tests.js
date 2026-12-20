function run(mod, testCase) {
  testCase("jam([false], [[0, \"flip\"]], [[0, \"flip\"]])", () => mod.jam([false], [[0, "flip"]], [[0, "flip"]]), [true]);
  testCase("jam([false], [[0, \"on\"]], [[0, \"off\"]])", () => mod.jam([false], [[0, "on"]], [[0, "off"]]), [false]);
  testCase("jam([true, false], [[0, \"off\"]], [null, [1, \"flip\"]])", () => mod.jam([true, false], [[0, "off"]], [null, [1, "flip"]]), [false, true]);
  testCase("jam([true], [[0, \"flip\"]], [[0, \"off\"]])", () => mod.jam([true], [[0, "flip"]], [[0, "off"]]), [false]);
  testCase("jam([true], [[0, \"off\"]], [[0, \"on\"]])", () => mod.jam([true], [[0, "off"]], [[0, "on"]]), [true]);
  testCase("jam([], [], [])", () => mod.jam([], [], []), []);
  testCase("jam([false], [[0, \"off\"]], [[0, \"on\"]])", () => mod.jam([false], [[0, "off"]], [[0, "on"]]), [false]);
}
