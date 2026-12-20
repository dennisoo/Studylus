#eval Studylus.check "exactMoves [] 0 (-2) (-2)" (exactMoves [] 0 (-2) (-2)) (some [])
#eval Studylus.check "exactMoves [4] 0 1 4" (exactMoves [4] 0 1 4) none
#eval Studylus.check "exactMoves [] 1 2 2" (exactMoves [] 1 2 2) none
#eval Studylus.check "exactMoves [-2] 3 5 (-1)" (exactMoves [-2] 3 5 (-1)) (some [-2, -2, -2])
#eval Studylus.check "exactMoves [1, 2] 2 0 3" (exactMoves [1, 2] 2 0 3) (some [1, 2])
#eval Studylus.check "exactMoves [1, 3] 2 0 6" (exactMoves [1, 3] 2 0 6) (some [3, 3])
#eval Studylus.check "exactMoves [0, 0, 2] 2 0 2" (exactMoves [0, 0, 2] 2 0 2) (some [0, 2])
#eval Studylus.check "exactMoves [2, -2] 2 1 1" (exactMoves [2, -2] 2 1 1) (some [2, -2])
#eval Studylus.check "exactMoves [4, -1] 2 0 3" (exactMoves [4, -1] 2 0 3) (some [4, -1])
#eval Studylus.check "exactMoves [3, -1] 2 0 1" (exactMoves [3, -1] 2 0 1) none
