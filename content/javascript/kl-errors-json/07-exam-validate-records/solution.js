function validUsersFromJson(jsonText) {
  let data;
  try {
    data = JSON.parse(jsonText);
  } catch (_err) {
    return [];
  }
  if (!Array.isArray(data)) return [];
  const valid = [];
  for (const entry of data) {
    if (
      entry !== null &&
      typeof entry === "object" &&
      !Array.isArray(entry) &&
      typeof entry.name === "string" &&
      entry.name.trim().length > 0 &&
      typeof entry.age === "number" &&
      Number.isFinite(entry.age) &&
      entry.age >= 0
    ) {
      valid.push(entry);
    }
  }
  return valid;
}
