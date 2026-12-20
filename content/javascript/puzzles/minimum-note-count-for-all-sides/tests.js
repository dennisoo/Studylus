function run(mod, testCase) {
  testCase("discardEnds([\"a\", \"x\", \"a\", \"b\", \"y\"], [\"a\", \"b\"], [])", () => mod.discardEnds(["a", "x", "a", "b", "y"], ["a", "b"], []), 1);
  testCase("discardEnds([\"a\", \"!\", \"b\"], [\"a\", \"b\"], [\"!\"])", () => mod.discardEnds(["a", "!", "b"], ["a", "b"], ["!"]), -1);
  testCase("discardEnds([], [], [])", () => mod.discardEnds([], [], []), 0);
  testCase("discardEnds([\"a\", \"a\", \"a\"], [\"a\"], [])", () => mod.discardEnds(["a", "a", "a"], ["a"], []), 2);
  testCase("discardEnds([\"z\", \"z\", \"a\", \"!\", \"a\", \"x\", \"x\", \"b\", \"u\"], [\"a\", \"b\"], [\"!\"])", () => mod.discardEnds(["z", "z", "a", "!", "a", "x", "x", "b", "u"], ["a", "b"], ["!"]), 4);
  testCase("discardEnds([\"x\", \"!\", \"y\", \"y\", \"!\", \"z\"], [], [\"!\"])", () => mod.discardEnds(["x", "!", "y", "y", "!", "z"], [], ["!"]), 4);
  testCase("discardEnds([\"x\", \"x\"], [\"a\"], [])", () => mod.discardEnds(["x", "x"], ["a"], []), -1);
  testCase("discardEnds([\"x\", \"a\", \"a\", \"y\"], [\"a\"], [])", () => mod.discardEnds(["x", "a", "a", "y"], ["a"], []), 2);
}
