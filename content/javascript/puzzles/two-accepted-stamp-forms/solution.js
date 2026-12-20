function stampForms(labels, records) {
  for (const label of labels) {
    const backward = [...label].reverse().join("");
    const prefix = records.findIndex((record) => record.startsWith(label));
    if (prefix >= 0 && records.some((record,index) => index !== prefix && record.endsWith(backward))) return label;
    const suffix = records.findIndex((record) => record.endsWith(backward));
    if (suffix >= 0 && records.some((record,index) => index !== suffix && record.startsWith(label))) return label;
  }
  return "";
}
