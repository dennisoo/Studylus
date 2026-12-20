function fewestBoats(weights, limit) {
  const order = weights.toSorted((a, b) => a - b);
  let light = 0;
  let heavy = order.length - 1;
  let boats = 0;
  while (light <= heavy) {
    if (order[light] + order[heavy] <= limit) {
      light += 1;
    }
    heavy -= 1;
    boats += 1;
  }
  return boats;
}
