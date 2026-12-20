function cleaningVisits(jobs, kits) {
  const waiting = jobs.map((tools, id) => ({tools, id}));
  return kits.map(kit => {
    const place = waiting.findIndex(job => (job.tools & kit) === job.tools);
    return place < 0 ? -1 : waiting.splice(place, 1)[0].id;
  });
}
