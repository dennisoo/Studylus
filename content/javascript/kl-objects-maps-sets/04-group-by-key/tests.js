function run(mod, testCase) {
  testCase(
    "groupByKey([{ kind: 'a', v: 1 }, { kind: 'b', v: 2 }, { kind: 'a', v: 3 }], 'kind')",
    () => mod.groupByKey([{ kind: "a", v: 1 }, { kind: "b", v: 2 }, { kind: "a", v: 3 }], "kind"),
    new Map([["a", [{ kind: "a", v: 1 }, { kind: "a", v: 3 }]], ["b", [{ kind: "b", v: 2 }]]])
  );
  testCase("groupByKey([], 'kind')", () => mod.groupByKey([], "kind"), new Map());
}
