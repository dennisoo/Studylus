const labels = ["low", "mid", "high"];
for (const [index, label] of labels.entries()) {
  if (index > 0) {
    console.log(`${index}-${label}`);
  }
}
