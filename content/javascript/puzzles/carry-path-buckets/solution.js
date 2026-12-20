function bucketTrips(capacity, left, right, orders) {
  let total = 0;
  for (const order of orders) {
    const change = order >= 0
      ? Math.min(order, left, capacity - right)
      : -Math.min(-order, right, capacity - left);
    left -= change;
    right += change;
    total += Math.abs(change);
  }
  return total;
}
