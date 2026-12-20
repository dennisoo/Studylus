#eval Studylus.check "editRibbon [] []" (editRibbon [] []) (some [])
#eval Studylus.check "editRibbon [\"x\", \"x\"] []" (editRibbon ["x", "x"] []) (some ["x", "x"])
#eval Studylus.check "editRibbon [\"a\", \"b\", \"c\", \"d\"] [.keep 1, .insert \"X\", .discard 2]" (editRibbon ["a", "b", "c", "d"] [.keep 1, .insert "X", .discard 2]) (some ["a", "X", "d"])
#eval Studylus.check "editRibbon [\"a\", \"b\"] [.keep 2]" (editRibbon ["a", "b"] [.keep 2]) (some ["a", "b"])
#eval Studylus.check "editRibbon [\"a\"] [.keep 2]" (editRibbon ["a"] [.keep 2]) none
#eval Studylus.check "editRibbon [\"a\"] [.keep 1, .discard 1]" (editRibbon ["a"] [.keep 1, .discard 1]) none
#eval Studylus.check "editRibbon [] [.insert \"x\", .keep 1]" (editRibbon [] [.insert "x", .keep 1]) none
#eval Studylus.check "editRibbon [\"\"] [.discard 0, .insert \"\", .keep 0]" (editRibbon [""] [.discard 0, .insert "", .keep 0]) (some ["", ""])
#eval Studylus.check "editRibbon [\"a\"] [.discard 1, .insert \"end\"]" (editRibbon ["a"] [.discard 1, .insert "end"]) (some ["end"])
