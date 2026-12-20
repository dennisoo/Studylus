#eval Studylus.check "pairSmaller [3, 1, 4] [2, 5, 4]" (pairSmaller [3, 1, 4] [2, 5, 4]) ([2, 1, 4])
#eval Studylus.check "pairSmaller [4, 4, 9] [4]" (pairSmaller [4, 4, 9] [4]) [4]
#eval Studylus.check "pairSmaller [5] [7, 0]" (pairSmaller [5] [7, 0]) [5]
#eval Studylus.check "pairSmaller [] [2]" (pairSmaller [] [2]) []
#eval Studylus.check "pairSmaller [2] []" (pairSmaller [2] []) []
#eval Studylus.check "pairSmaller [] []" (pairSmaller [] []) []
#eval Studylus.check "pairSmaller [0, 0] [0, 3]" (pairSmaller [0, 0] [0, 3]) ([0, 0])
