def sumList : List Nat -> Nat
  | [] => 0
  | x :: xs => x + sumList xs

def sumAcc (acc : Nat) : List Nat -> Nat
  | [] => acc
  | x :: xs => sumAcc (acc + x) xs

#eval sumList [4, 5, 6]
#eval sumAcc 0 [4, 5, 6]
#eval sumAcc 0 (List.range 1000000)
