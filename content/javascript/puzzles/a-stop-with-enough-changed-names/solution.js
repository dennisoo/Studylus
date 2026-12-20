function nameBoundary(first, second, changed) {
  let mismatches = 0;
  for (let cut = 0; cut <= first.length; cut += 1) {
    const tail = first.slice(cut);
    const rolled = tail.length ? tail[tail.length - 1] + tail.slice(0, -1) : "";
    if (mismatches === changed && rolled === second.slice(cut)) {
      return cut;
    }
    if (cut < first.length && first[cut] !== second[cut]) {
      mismatches += 1;
    }
  }
  return -1;
}
