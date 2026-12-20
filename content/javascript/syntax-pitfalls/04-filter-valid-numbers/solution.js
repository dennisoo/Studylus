function finiteNumbers(values) {
  return values.filter((v) => typeof v === "number" && Number.isFinite(v));
}
