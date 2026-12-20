function run(mod, testCase) {
  const moves = [["pen", "A"], ["ink", "A"], ["pen", "B"]];
  testCase('itemsOnShelf([["pen", "A"], ["ink", "A"], ["pen", "B"]], "A")', () => mod.itemsOnShelf(moves, "A"), 1);
  testCase('itemsOnShelf([["pen", "A"], ["ink", "A"], ["pen", "B"]], "B")', () => mod.itemsOnShelf(moves, "B"), 1);
  testCase('itemsOnShelf([["pen", "A"], ["ink", "A"], ["pen", "B"]], "C")', () => mod.itemsOnShelf(moves, "C"), 0);
  testCase('itemsOnShelf([], "A")', () => mod.itemsOnShelf([], "A"), 0);
  testCase('itemsOnShelf([["pen", "A"], ["pen", "B"], ["pen", "A"]], "A")', () => mod.itemsOnShelf([["pen", "A"], ["pen", "B"], ["pen", "A"]], "A"), 1);
  testCase('itemsOnShelf([["pen", "A"], ["pen", "A"]], "A")', () => mod.itemsOnShelf([["pen", "A"], ["pen", "A"]], "A"), 1);
}
