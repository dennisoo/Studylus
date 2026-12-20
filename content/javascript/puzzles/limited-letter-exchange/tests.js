function run(mod, testCase) {
  testCase("returnOffer([\"ab\",\"ba\",\"ba\"])", () => mod.returnOffer(["ab","ba","ba"]), 1);
  testCase("returnOffer([\"aa\",\"ab\",\"ba\"])", () => mod.returnOffer(["aa","ab","ba"]), 1);
  testCase("returnOffer([])", () => mod.returnOffer([]), -1);
  testCase("returnOffer([\"aa\",\"aa\"])", () => mod.returnOffer(["aa","aa"]), -1);
  testCase("returnOffer([\"xy\",\"yx\",\"xy\",\"yx\"])", () => mod.returnOffer(["xy","yx","xy","yx"]), -1);
  testCase("returnOffer([\"ab\",\"bc\",\"ca\"])", () => mod.returnOffer(["ab","bc","ca"]), -1);
  testCase("returnOffer([\"ab\",\"ba\",\"cd\",\"dc\"])", () => mod.returnOffer(["ab","ba","cd","dc"]), 0);
}
