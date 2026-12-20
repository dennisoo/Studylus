function finalPosition(commands) {
  let x = 0;
  let y = 0;
  for (const cmd of commands) {
    if (cmd === "U") y += 1;
    else if (cmd === "D") y -= 1;
    else if (cmd === "R") x += 1;
    else if (cmd === "L") x -= 1;
  }
  return [x, y];
}
