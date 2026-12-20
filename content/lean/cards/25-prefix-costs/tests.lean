#eval Studylus.check "prefixCosts []" (prefixCosts []) []
#eval Studylus.check "prefixCosts [-3]" (prefixCosts [-3]) [-3]
#eval Studylus.check "prefixCosts [0]" (prefixCosts [0]) [0]
#eval Studylus.check "prefixCosts [2, 2, 2]" (prefixCosts [2, 2, 2]) ([2, 4, 6])
#eval Studylus.check "prefixCosts [4, 0, -7, 2]" (prefixCosts [4, 0, -7, 2]) ([4, 4, -3, -1])
#eval Studylus.check "(prefixCosts (List.replicate 100000 1)).length" ((prefixCosts (List.replicate 100000 1)).length) 100000
