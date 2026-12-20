def sumAcc (acc : Nat) : List Nat -> Nat
  | [] => acc
  | x :: xs => sumAcc (acc + x) xs

def prodAcc (acc : Nat) : List Nat -> Nat
  | [] => acc
  | x :: xs => prodAcc (acc * x) xs

def lenAcc (acc : Nat) : List Nat -> Nat
  | [] => acc
  | _ :: xs => lenAcc (acc + 1) xs

#eval sumAcc 100 [1, 2, 3]
#eval prodAcc 10 [2, 3]
#eval prodAcc 0 [2, 3]
#eval lenAcc 5 [7, 7]
#eval lenAcc 5 []
