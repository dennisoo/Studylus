def sumList : List Nat -> Nat
  | [] => 0
  | x :: xs => x + sumList xs

#eval sumList [4, 5, 6]
#eval sumList []
