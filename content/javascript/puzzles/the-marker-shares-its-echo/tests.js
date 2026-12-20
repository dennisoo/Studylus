function run(mod, testCase) {
  testCase("mirrorEcho([\"x..\", \"...\"], 0, 0)", () => mod.mirrorEcho(["x..", "..."], 0, 0), ["x.x", "..."]);
  testCase("mirrorEcho([\"xx.\", \"...\"], 0, 1)", () => mod.mirrorEcho(["xx.", "..."], 0, 1), ["xx.", ".x."]);
  testCase("mirrorEcho([\"x.x\", \"..x\"], 0, 0)", () => mod.mirrorEcho(["x.x", "..x"], 0, 0), ["x.x", "..x"]);
  testCase("mirrorEcho([\"..x\", \"...\", \"..x\"], 0, 2)", () => mod.mirrorEcho(["..x", "...", "..x"], 0, 2), ["x.x", "...", "..x"]);
  testCase("mirrorEcho([\"a\"], 0, 0)", () => mod.mirrorEcho(["a"], 0, 0), ["a"]);
  testCase("mirrorEcho([\"x.\", \"..\"], 0, 0)", () => mod.mirrorEcho(["x.", ".."], 0, 0), ["xx", ".."]);
  testCase("mirrorEcho([\"a\", \".\"], 0, 0)", () => mod.mirrorEcho(["a", "."], 0, 0), ["a", "a"]);
}
