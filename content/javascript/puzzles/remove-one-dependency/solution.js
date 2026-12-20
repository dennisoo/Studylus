function withdrawNote(size, notes) {
  let perfect = 0;
  const soleMiss = Array(notes.length).fill(0);
  const places = [0];
  function place() {
    if (places.length === size) {
      const bad = notes.flatMap(([a, b, gap], i) =>
        Math.abs(places[a] - places[b]) === gap ? [] : [i]);
      if (bad.length === 0) perfect++;
      if (bad.length === 1) soleMiss[bad[0]]++;
      return;
    }
    for (let slot = 1; slot < size; slot++) {
      if (places.includes(slot)) continue;
      places.push(slot);
      place();
      places.pop();
    }
  }
  place();
  return soleMiss.findIndex(count => perfect + count === 1);
}
