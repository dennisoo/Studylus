#eval Studylus.check "firstSafe 5 [] [1]" (firstSafe 5 [] [1]) none
#eval Studylus.check "firstSafe 5 [1] []" (firstSafe 5 [1] []) none
#eval Studylus.check "firstSafe 0 [0] [0]" (firstSafe 0 [0] [0]) (some (0, 0))
#eval Studylus.check "firstSafe 1 [2, 1] [1]" (firstSafe 1 [2, 1] [1]) none
#eval Studylus.check "firstSafe 6 [2] [8, 4, 1]" (firstSafe 6 [2] [8, 4, 1]) (some (2, 4))
#eval Studylus.check "firstSafe 5 [4, 1] [3, 1]" (firstSafe 5 [4, 1] [3, 1]) (some (4, 1))
#eval Studylus.check "firstSafe 4 [6, 6, 3] [2, 1]" (firstSafe 4 [6, 6, 3] [2, 1]) (some (3, 1))
