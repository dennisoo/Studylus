function spareTag(tags, needed, required) {
  for (const [i, removed] of tags.entries()) {
    if (tags.indexOf(removed) === tags.lastIndexOf(removed)) {
      continue;
    }
    const shorter = tags.slice(0, i).concat(tags.slice(i + 1));
    for (let cut = 1; cut < shorter.length; cut += 1) {
      const leftCount = shorter.slice(0, cut).filter(tag => tag === needed).length;
      const rightKinds = new Set(shorter.slice(cut)).size;
      if (leftCount === 1 && rightKinds >= required) {
        return [i, cut];
      }
    }
  }
  return [];
}
