function probe(text) {
  try {
    console.log("try");
    return JSON.parse(text).x;
  } catch (_err) {
    console.log("catch");
    return -1;
  } finally {
    console.log("finally");
  }
}
console.log(probe("bad"));
