function run(mod, testCase) {
  testCase(
    "collectTags([{ tags: [' JS ', 'web'] }, { tags: ['js', '  ', 'Node'] }])",
    () => mod.collectTags([{ tags: [" JS ", "web"] }, { tags: ["js", "  ", "Node"] }]),
    ["js", "node", "web"]
  );
  testCase("collectTags([])", () => mod.collectTags([]), []);
  testCase("collectTags([{ tags: [''] }])", () => mod.collectTags([{ tags: [""] }]), []);
}
