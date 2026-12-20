function parseJsonObject(text) {
  try {
    const data = JSON.parse(text);
    if (data !== null && typeof data === "object" && !Array.isArray(data)) {
      return data;
    }
    return null;
  } catch (_err) {
    return null;
  }
}
