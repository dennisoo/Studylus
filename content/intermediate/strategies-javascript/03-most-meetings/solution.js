function mostMeetings(meetings) {
  let count = 0;
  let freeFrom = 0;
  for (const [start, end] of meetings.toSorted((a, b) => a[1] - b[1])) {
    if (start >= freeFrom) {
      count += 1;
      freeFrom = end;
    }
  }
  return count;
}
