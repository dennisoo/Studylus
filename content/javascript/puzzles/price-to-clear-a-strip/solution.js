function risePrice(strip, fees) {
  let states = [[0, Infinity], [0, Infinity], [0, Infinity]];
  for (let index = 0; index < strip.length; index += 1) {
    const next = Array.from({ length: 3 }, () => [Infinity, Infinity]);
    for (let letter = 0; letter < 3; letter += 1) {
      const price = strip[index] === "abc"[letter] ? 0 : fees[index];
      for (let prev = 0; prev < 3; prev += 1) {
        const rise = index > 0 && prev < letter ? 1 : 0;
        for (let count = 0; count <= 1 - rise; count += 1) {
          next[letter][count + rise] = Math.min(next[letter][count + rise], states[prev][count] + price);
        }
      }
    }
    states = next;
  }
  const answer = Math.min(...states.map((costs) => costs[1]));
  return answer === Infinity ? -1 : answer;
}
