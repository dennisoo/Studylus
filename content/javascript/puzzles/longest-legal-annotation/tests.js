function run(mod, testCase) {
  testCase("bookendSpan(\"ABAACBA\", 2, [])", () => mod.bookendSpan("ABAACBA", 2, []), 4);
  testCase("bookendSpan(\"\", 2, [])", () => mod.bookendSpan("", 2, []), 0);
  testCase("bookendSpan(\"A\", 1, [])", () => mod.bookendSpan("A", 1, []), 1);
  testCase("bookendSpan(\"AAAA\", 1, [\"AA\"])", () => mod.bookendSpan("AAAA", 1, ["AA"]), 1);
  testCase("bookendSpan(\"ABCA\", 3, [])", () => mod.bookendSpan("ABCA", 3, []), 4);
  testCase("bookendSpan(\"ABBA\", 2, [\"BA\"])", () => mod.bookendSpan("ABBA", 2, ["BA"]), 0);
  testCase("bookendSpan(\"ABABACA\", 2, [\"CA\",\"CA\"])", () => mod.bookendSpan("ABABACA", 2, ["CA","CA"]), 5);
  testCase("bookendSpan(\"ABAACBA\", 3, [])", () => mod.bookendSpan("ABAACBA", 3, []), 7);
  testCase("bookendSpan(\"ABCA\", 3, [\"BA\"])", () => mod.bookendSpan("ABCA", 3, ["BA"]), 4);
}
