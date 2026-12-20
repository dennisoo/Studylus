const scans = ["ann", "bo", "ann", "cy", "bo", "ann"];
const visits = new Map();
const names = new Set();
for (const name of scans) {
  visits.set(name, (visits.get(name) ?? 0) + 1);
  names.add(name);
}
console.log(visits.get("ann"), visits.get("zed"));
console.log(names.size, names.has("cy"));
