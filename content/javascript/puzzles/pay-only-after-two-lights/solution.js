function lightPayments(events) {
  let streak = 0;
  const amounts = [];
  for (const event of events) {
    if (event === 1) streak += 1;
    else if (event === 0) streak = 0;
    else if (streak >= 2) {
      amounts.push(2);
      streak = 0;
    } else amounts.push(0);
  }
  return amounts;
}
