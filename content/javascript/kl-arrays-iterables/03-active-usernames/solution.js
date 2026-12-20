function activeHandles(users) {
  return users
    .filter((u) => u.active === true)
    .map((u) => u.handle.toLowerCase())
    .sort();
}
