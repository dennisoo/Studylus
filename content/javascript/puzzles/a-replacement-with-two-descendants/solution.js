function chooseDAGLink(roads, origins, goal) {
  for (const [station,links] of roads.entries()) {
    for (const old of links.slice().sort((a,b) => a - b)) {
      for (let dest = station + 1; dest < roads.length; dest += 1) {
        if (links.includes(dest)) continue;
        const reach = Array(roads.length).fill(false);
        for (let index = roads.length - 1; index >= 0; index -= 1) {
          reach[index] = index === goal || roads[index].some((to) => reach[index === station && to === old ? dest : to]);
        }
        if ([...new Set(origins)].filter((origin) => reach[origin]).length === 2) return [station,old,dest];
      }
    }
  }
  return [];
}
