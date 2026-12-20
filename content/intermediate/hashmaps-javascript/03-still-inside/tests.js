function run(mod, testCase) {
  testCase('stillInside(["ann", "bo", "ann"])', () => mod.stillInside(["ann", "bo", "ann"]), ["bo"]);
  testCase("stillInside([])", () => mod.stillInside([]), []);
  testCase('stillInside(["cy", "ann", "bo"])', () => mod.stillInside(["cy", "ann", "bo"]), ["ann", "bo", "cy"]);
  testCase('stillInside(["ann", "ann", "ann"])', () => mod.stillInside(["ann", "ann", "ann"]), ["ann"]);
  testCase('stillInside(["bo", "ann", "bo", "ann"])', () => mod.stillInside(["bo", "ann", "bo", "ann"]), []);
}
