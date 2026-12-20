#eval Studylus.check "myReverse []" (myReverse []) ([] : List Nat)
#eval Studylus.check "myReverse [4]" (myReverse [4]) [4]
#eval Studylus.check "myReverse [1, 2, 3]" (myReverse [1, 2, 3]) [3, 2, 1]
#eval Studylus.check "myReverse [1, 1, 2]" (myReverse [1, 1, 2]) [2, 1, 1]
#eval Studylus.check "myReverse [5, 6, 7, 8]" (myReverse [5, 6, 7, 8]) [8, 7, 6, 5]
