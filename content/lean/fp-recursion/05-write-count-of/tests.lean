#eval Studylus.check "countOf 2 [1, 2, 2, 3]" (countOf 2 [1, 2, 2, 3]) 2
#eval Studylus.check "countOf 5 []" (countOf 5 []) 0
#eval Studylus.check "countOf 4 [4]" (countOf 4 [4]) 1
#eval Studylus.check "countOf 0 [0, 1, 0, 0]" (countOf 0 [0, 1, 0, 0]) 3
#eval Studylus.check "countOf 9 [1, 2, 3]" (countOf 9 [1, 2, 3]) 0
#eval Studylus.check "countOf 7 [7, 7, 7, 7]" (countOf 7 [7, 7, 7, 7]) 4
