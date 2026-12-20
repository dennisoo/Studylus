function run(mod, testCase) {
  testCase('rankPlayers([["mia", 12], ["ben", 30], ["ana", 12]])', () => mod.rankPlayers([["mia", 12], ["ben", 30], ["ana", 12]]), ["ben", "ana", "mia"]);
  testCase("rankPlayers([])", () => mod.rankPlayers([]), []);
  testCase('rankPlayers([["zoe", 5]])', () => mod.rankPlayers([["zoe", 5]]), ["zoe"]);
  testCase('rankPlayers([["cy", 1], ["bo", 1], ["al", 1]])', () => mod.rankPlayers([["cy", 1], ["bo", 1], ["al", 1]]), ["al", "bo", "cy"]);
  testCase('rankPlayers([["ana", 9], ["ben", 100], ["cy", 20]])', () => mod.rankPlayers([["ana", 9], ["ben", 100], ["cy", 20]]), ["ben", "cy", "ana"]);
  testCase('rankPlayers([["eva", 0], ["tom", -3], ["kim", 0]])', () => mod.rankPlayers([["eva", 0], ["tom", -3], ["kim", 0]]), ["eva", "kim", "tom"]);
}
