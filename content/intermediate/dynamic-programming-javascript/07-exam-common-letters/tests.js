function run(mod, testCase) {
  testCase('commonLength("carpet", "market")', () => mod.commonLength("carpet", "market"), 4);
  testCase('commonLength("abc", "xyz")', () => mod.commonLength("abc", "xyz"), 0);
  testCase('commonLength("", "abc")', () => mod.commonLength("", "abc"), 0);
  testCase('commonLength("abc", "abc")', () => mod.commonLength("abc", "abc"), 3);
  testCase('commonLength("abcde", "ace")', () => mod.commonLength("abcde", "ace"), 3);
  testCase('commonLength("ab", "ba")', () => mod.commonLength("ab", "ba"), 1);
  testCase('commonLength("a", "aaa")', () => mod.commonLength("a", "aaa"), 1);
  testCase('commonLength("abab", "baba")', () => mod.commonLength("abab", "baba"), 3);
  testCase('commonLength("aXbYc", "abcx")', () => mod.commonLength("aXbYc", "abcx"), 3);
  testCase('commonLength("A", "a")', () => mod.commonLength("A", "a"), 0);
  testCase('commonLength("stone", "longest")', () => mod.commonLength("stone", "longest"), 3);
  testCase('commonLength("azbcx", "axbcz")', () => mod.commonLength("azbcx", "axbcz"), 3);
}
function grow(mod, size) {
  return mod.commonLength("ab".repeat(size), "c".repeat(size));
}
