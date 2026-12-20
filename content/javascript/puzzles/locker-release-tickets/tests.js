function run(mod, testCase) {
  testCase("lockerTickets(\"abaab\")", () => mod.lockerTickets("abaab"), [1,2,1]);
  testCase("lockerTickets(\"abbaab\")", () => mod.lockerTickets("abbaab"), [1,2,1,2]);
  testCase("lockerTickets(\"\")", () => mod.lockerTickets(""), []);
  testCase("lockerTickets(\"aaaa\")", () => mod.lockerTickets("aaaa"), [1,1]);
  testCase("lockerTickets(\"abcabcb\")", () => mod.lockerTickets("abcabcb"), [1,2,3,2]);
  testCase("lockerTickets(\"aabba\")", () => mod.lockerTickets("aabba"), [1,1,1]);
  testCase("lockerTickets(\"abbcacb\")", () => mod.lockerTickets("abbcacb"), [1,2,2,2]);
  testCase("lockerTickets(\"abacaa\")", () => mod.lockerTickets("abacaa"), [1,2,1,3]);
  testCase("lockerTickets(\"aabaaba\")", () => mod.lockerTickets("aabaaba"), [1,1,2,2]);
}
