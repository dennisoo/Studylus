function foldNotes(line) {
  const fields = line.split("|");
  const result = [];
  for (let index = 0; index < fields.length; index += 3) {
    const group = fields.slice(index,index + 3);
    if (group.length === 3 && group[0] && group[0][0] === group[2][0]) result.push(group.join(""));
    else result.push(...group);
  }
  return result.join("|");
}
