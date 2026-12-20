function run(mod, testCase) {
  testCase("longestUniqueLength('abcabcbb')", () => mod.longestUniqueLength("abcabcbb"), 3);
  testCase("longestUniqueLength('bbbbb')", () => mod.longestUniqueLength("bbbbb"), 1);
  testCase("longestUniqueLength('')", () => mod.longestUniqueLength(""), 0);
  testCase("longestUniqueLength('abba')", () => mod.longestUniqueLength("abba"), 2);
}
function grow(mod, size) {
  let s = "";
  for (let i = 0; i < size; i++) s += String.fromCharCode(97 + (i % 10));
  return mod.longestUniqueLength(s);
}
