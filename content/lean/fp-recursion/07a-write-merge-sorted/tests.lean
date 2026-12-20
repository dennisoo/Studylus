#eval Studylus.check "mergeSorted [1, 4, 6] [2, 3, 9]" (mergeSorted [1, 4, 6] [2, 3, 9]) [1, 2, 3, 4, 6, 9]
#eval Studylus.check "mergeSorted [] [5]" (mergeSorted [] [5]) [5]
#eval Studylus.check "mergeSorted [] []" (mergeSorted [] []) ([] : List Nat)
#eval Studylus.check "mergeSorted [7, 8] []" (mergeSorted [7, 8] []) [7, 8]
#eval Studylus.check "mergeSorted [1, 3] [1, 2]" (mergeSorted [1, 3] [1, 2]) [1, 1, 2, 3]
#eval Studylus.check "mergeSorted [1, 2, 3] [7, 8]" (mergeSorted [1, 2, 3] [7, 8]) [1, 2, 3, 7, 8]
#eval Studylus.check "mergeSorted [7, 8] [1, 2, 3]" (mergeSorted [7, 8] [1, 2, 3]) [1, 2, 3, 7, 8]
#eval Studylus.check "mergeSorted [2, 2] [2]" (mergeSorted [2, 2] [2]) [2, 2, 2]
#eval Studylus.check "mergeSorted [1, 5] [2, 3, 4, 6]" (mergeSorted [1, 5] [2, 3, 4, 6]) [1, 2, 3, 4, 5, 6]
