#eval Studylus.check "doubleAll [1, 2, 3]" (doubleAll [1, 2, 3]) [2, 4, 6]
#eval Studylus.check "doubleAll []" (doubleAll []) ([] : List Nat)
#eval Studylus.check "doubleAll [0]" (doubleAll [0]) [0]
#eval Studylus.check "doubleAll [5, 0, 7]" (doubleAll [5, 0, 7]) [10, 0, 14]
