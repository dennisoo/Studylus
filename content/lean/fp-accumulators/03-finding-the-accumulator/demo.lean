def sumList : List Nat -> Nat
  | [] => 0
  | x :: xs => x + sumList xs

def sum (xs : List Nat) : Nat :=
  go 0 xs
where
  go (acc : Nat) : List Nat -> Nat
    | [] => acc
    | x :: xs => go (acc + x) xs

def revOnto (acc : List Nat) : List Nat -> List Nat
  | [] => acc
  | x :: xs => revOnto (x :: acc) xs

#eval sum.go 10 [1, 2, 3] == 10 + sumList [1, 2, 3]
#eval sum [4, 5, 6]
#eval revOnto [] [1, 2, 3]
#eval revOnto [9, 8] [1, 2, 3]
