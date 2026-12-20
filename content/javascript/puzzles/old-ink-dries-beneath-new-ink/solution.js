function dryLayers(events) {
  const stack = [];
  for (const event of events) {
    if (event > 0) {
      stack.push(event);
      continue;
    }
    let time = -event;
    while (time > 0 && stack.length) {
      const top = stack.pop();
      if (top > time) {
        stack.push(top - time);
        break;
      }
      time -= top;
    }
  }
  return stack;
}
