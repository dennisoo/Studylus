function borrowChairs(initial, events) {
  const chairs = initial.slice();
  const loans = initial.map(() => []);
  for (const [kind,lender,borrower,count] of events) {
    if (kind === 0 && chairs[lender] >= count) {
      chairs[lender] -= count;
      chairs[borrower] += count;
      loans[lender].push([borrower,count]);
    }
    if (kind === 1 && loans[lender].length) {
      const [room,amount] = loans[lender].at(-1);
      if (chairs[room] >= amount) {
        chairs[room] -= amount;
        chairs[lender] += amount;
        loans[lender].pop();
      }
    }
  }
  return chairs;
}
