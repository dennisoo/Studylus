#eval Studylus.check "repeatItem 3 7" (repeatItem 3 7) [7, 7, 7]
#eval Studylus.check "repeatItem 0 7" (repeatItem 0 7) ([] : List Nat)
#eval Studylus.check "repeatItem 1 4" (repeatItem 1 4) [4]
#eval Studylus.check "decode []" (decode []) ([] : List Nat)
#eval Studylus.check "decode [Run.mk 2 1, Run.mk 3 2, Run.mk 1 1]" (decode [Run.mk 2 1, Run.mk 3 2, Run.mk 1 1]) [1, 1, 2, 2, 2, 1]
#eval Studylus.check "decode [Run.mk 0 5, Run.mk 2 6]" (decode [Run.mk 0 5, Run.mk 2 6]) [6, 6]
#eval Studylus.check "decode [Run.mk 1 9]" (decode [Run.mk 1 9]) [9]
#eval Studylus.check "encode []" (encode []) ([] : List Run)
#eval Studylus.check "encode [4]" (encode [4]) [Run.mk 1 4]
#eval Studylus.check "encode [1, 1, 2, 2, 2, 1]" (encode [1, 1, 2, 2, 2, 1]) [Run.mk 2 1, Run.mk 3 2, Run.mk 1 1]
#eval Studylus.check "encode [1, 2, 3]" (encode [1, 2, 3]) [Run.mk 1 1, Run.mk 1 2, Run.mk 1 3]
#eval Studylus.check "encode [5, 5, 5, 5]" (encode [5, 5, 5, 5]) [Run.mk 4 5]
#eval Studylus.check "encode [0, 0, 1]" (encode [0, 0, 1]) [Run.mk 2 0, Run.mk 1 1]
#eval Studylus.check "decode (encode [3, 3, 4, 3, 3, 3, 9])" (decode (encode [3, 3, 4, 3, 3, 3, 9])) [3, 3, 4, 3, 3, 3, 9]
#eval Studylus.check "decode (encode [])" (decode (encode [])) ([] : List Nat)
#eval Studylus.check "longestRun []" (longestRun []) 0
#eval Studylus.check "longestRun [8]" (longestRun [8]) 1
#eval Studylus.check "longestRun [1, 1, 2, 2, 2, 1]" (longestRun [1, 1, 2, 2, 2, 1]) 3
#eval Studylus.check "longestRun [1, 1, 1, 2, 2]" (longestRun [1, 1, 1, 2, 2]) 3
#eval Studylus.check "longestRun [1, 2, 1, 2, 1]" (longestRun [1, 2, 1, 2, 1]) 1
#eval Studylus.check "longestRun [4, 4, 4, 4]" (longestRun [4, 4, 4, 4]) 4
