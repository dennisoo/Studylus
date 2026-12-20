function returnOffer(offers) {
  const counts = new Map();
  for (const offer of offers) counts.set(offer, (counts.get(offer) ?? 0) + 1);
  return offers.findIndex(([give, want]) =>
    give !== want && counts.get(want + give) === 1);
}
