#eval Studylus.check "myReverse [1, 2, 3]" (myReverse [1, 2, 3]) [3, 2, 1]
#eval Studylus.check "myReverse []" (myReverse []) ([] : List Nat)
#eval Studylus.check "myReverse [7]" (myReverse [7]) [7]
#eval Studylus.check "myReverse [1, 2]" (myReverse [1, 2]) [2, 1]
#eval Studylus.check "myReverse [4, 4, 5]" (myReverse [4, 4, 5]) [5, 4, 4]
#eval Studylus.check "myReverse [1, 2, 3, 4, 5]" (myReverse [1, 2, 3, 4, 5]) [5, 4, 3, 2, 1]
