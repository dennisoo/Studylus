function relabelRecords(labels, edits) {
  const list = labels.slice();
  return edits.map(([index,label]) => {
    const old = list[index];
    const count = list.slice(0,index).filter((entry) => entry === label).length;
    list[index] = label;
    return [old,count];
  });
}
