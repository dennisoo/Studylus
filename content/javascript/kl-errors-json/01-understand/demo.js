const raw = '{"port":8080}';
let parsed = null;
try {
  parsed = JSON.parse(raw);
} catch (_err) {
  parsed = null;
}
console.log(parsed);
