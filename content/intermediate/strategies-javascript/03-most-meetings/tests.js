function run(mod, testCase) {
  testCase('mostMeetings([[9, 12], [10, 11], [13, 15], [12, 14], [11, 13]])', () => mod.mostMeetings([[9, 12], [10, 11], [13, 15], [12, 14], [11, 13]]), 3);
  testCase('mostMeetings([])', () => mod.mostMeetings([]), 0);
  testCase('mostMeetings([[1, 2]])', () => mod.mostMeetings([[1, 2]]), 1);
  testCase('mostMeetings([[1, 10], [2, 3], [4, 5]])', () => mod.mostMeetings([[1, 10], [2, 3], [4, 5]]), 2);
  testCase('mostMeetings([[1, 5], [4, 6], [5, 9]])', () => mod.mostMeetings([[1, 5], [4, 6], [5, 9]]), 2);
  testCase('mostMeetings([[1, 4], [2, 5], [3, 6]])', () => mod.mostMeetings([[1, 4], [2, 5], [3, 6]]), 1);
  testCase('mostMeetings([[3, 4], [1, 2], [2, 3]])', () => mod.mostMeetings([[3, 4], [1, 2], [2, 3]]), 3);
  testCase('mostMeetings([[1, 2], [1, 2]])', () => mod.mostMeetings([[1, 2], [1, 2]]), 1);
  testCase('mostMeetings([[0, 1], [5, 8], [1, 5]])', () => mod.mostMeetings([[0, 1], [5, 8], [1, 5]]), 3);
  testCase('mostMeetings([[0, 2], [2, 4], [4, 6], [6, 8], [1, 3], [1, 3], [1, 3], [3, 5], [5, 7], [5, 7], [5, 7]])', () => mod.mostMeetings([[0, 2], [2, 4], [4, 6], [6, 8], [1, 3], [1, 3], [1, 3], [3, 5], [5, 7], [5, 7], [5, 7]]), 4);
  testCase("Input stays unchanged", () => {
    const value = [[3, 4], [1, 2]];
    const result = mod.mostMeetings(value);
    return [result, value];
  }, [2, [[3, 4], [1, 2]]]);
}
