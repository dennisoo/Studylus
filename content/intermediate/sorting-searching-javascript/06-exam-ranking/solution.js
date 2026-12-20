function rankPlayers(players) {
  const ranking = players.toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return ranking.map(([name]) => name);
}
