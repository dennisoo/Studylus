function collectTags(posts) {
  const clean = posts
    .flatMap((post) => post.tags)
    .map((tag) => tag.trim().toLowerCase())
    .filter((tag) => tag.length > 0);
  return [...new Set(clean)].sort();
}
