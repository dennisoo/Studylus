function cupSwap(cups, choices, zeros, pairs) {
  return choices.findIndex(([index,label]) => {
    const trial = cups.slice();
    trial[index] = label;
    const first = trial.filter((entry) => entry === 0).length === zeros;
    const second = trial.filter((entry,index) => index > 0 && entry === trial[index - 1]).length === pairs;
    return first !== second;
  });
}
