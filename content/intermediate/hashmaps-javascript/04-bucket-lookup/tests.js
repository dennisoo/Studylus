function run(mod, testCase) {
  const four = [[["kiwi", 4], ["plum", 9]], [], [], [["fig", 3]]];
  const three = [[["fig", 3], ["banana", 6]], [["kiwi", 4]], []];
  testCase('findValue([[["kiwi", 4], ["plum", 9]], [], [], [["fig", 3]]], "plum")', () => mod.findValue(four, "plum"), 9);
  testCase('findValue([[["kiwi", 4], ["plum", 9]], [], [], [["fig", 3]]], "fig")', () => mod.findValue(four, "fig"), 3);
  testCase('findValue([[["kiwi", 4], ["plum", 9]], [], [], [["fig", 3]]], "pear")', () => mod.findValue(four, "pear"), undefined);
  testCase('findValue([[["kiwi", 4], ["plum", 9]], [], [], [["fig", 3]]], "apple")', () => mod.findValue(four, "apple"), undefined);
  testCase('findValue([[["fig", 3], ["banana", 6]], [["kiwi", 4]], []], "banana")', () => mod.findValue(three, "banana"), 6);
  testCase('findValue([[["fig", 3], ["banana", 6]], [["kiwi", 4]], []], "kiwi")', () => mod.findValue(three, "kiwi"), 4);
}
