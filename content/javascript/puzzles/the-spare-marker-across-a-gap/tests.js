function run(mod, testCase) {
  testCase("spareMarkers([\"A\", \"B\", \"Bee\", \"Bzz\"], \"A\", \"B\", 1, 2)", () => mod.spareMarkers(["A", "B", "Bee", "Bzz"], "A", "B", 1, 2), [0, 2]);
  testCase("spareMarkers([\"A\", \"Bee\"], \"A\", \"B\", 1, 2)", () => mod.spareMarkers(["A", "Bee"], "A", "B", 1, 2), []);
  testCase("spareMarkers([], \"A\", \"\", 0, 0)", () => mod.spareMarkers([], "A", "", 0, 0), []);
  testCase("spareMarkers([\"A\", \"A\"], \"A\", \"\", 0, 0)", () => mod.spareMarkers(["A", "A"], "A", "", 0, 0), [0, 1]);
  testCase("spareMarkers([\"A\", \"C\", \"C\", \"Bee\"], \"A\", \"B\", 0, 1)", () => mod.spareMarkers(["A", "C", "C", "Bee"], "A", "B", 0, 1), []);
  testCase("spareMarkers([\"X\", \"A\", \"Bee\", \"A\", \"B\"], \"A\", \"B\", 0, 0)", () => mod.spareMarkers(["X", "A", "Bee", "A", "B"], "A", "B", 0, 0), [1, 2]);
}
