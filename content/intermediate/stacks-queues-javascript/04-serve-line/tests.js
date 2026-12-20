function run(mod, testCase) {
  testCase('serveLine(["ana", "ben", "next", "cy", "next"])', () => mod.serveLine(["ana", "ben", "next", "cy", "next"]), ["ana", "ben"]);
  testCase('serveLine(["next", "ana", "next"])', () => mod.serveLine(["next", "ana", "next"]), ["ana"]);
  testCase('serveLine([])', () => mod.serveLine([]), []);
  testCase('serveLine(["ana", "ben", "cy"])', () => mod.serveLine(["ana", "ben", "cy"]), []);
  testCase('serveLine(["ana", "next", "next", "ben", "next"])', () => mod.serveLine(["ana", "next", "next", "ben", "next"]), ["ana", "ben"]);
}
