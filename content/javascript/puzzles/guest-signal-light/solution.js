function lastGuest(events) {
  let left = "Ada";
  let right = "Bo";
  let heard = "";
  for (const event of events) {
    if (event === "S") [left, right] = [right, left];
    else heard = event === "L" ? left : right;
  }
  return heard;
}
