function activeAtChecks(starts, checks) {
  const actions = [];
  for (const [index,[time,id,span]] of starts.entries()) {
    actions.push([time,1,index,id,span]);
    actions.push([time + span,0,index,id,span]);
  }
  for (const [index,[time,id]] of checks.entries()) actions.push([time,2,index,id,0]);
  actions.sort((a,b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  const active = new Map();
  const output = [];
  for (const [,kind,index,id,span] of actions) {
    if (kind === 0 && active.get(id) === index) active.delete(id);
    if (kind === 1) {
      if (span > 0) active.set(id,index);
      else active.delete(id);
    }
    if (kind === 2) output.push([active.has(id),active.size]);
  }
  return output;
}
