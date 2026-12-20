function serveLine(events) {
  const line = [];
  const served = [];
  for (const event of events) {
    if (event !== "next") {
      line.push(event);
    } else if (line.length > 0) {
      served.push(line.shift());
    }
  }
  return served;
}
