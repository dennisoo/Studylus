def collect (acc : List Nat) : List Nat -> List Nat
  | [] => acc
  | x :: xs => collect (x :: acc) xs

def collectBig (acc : List Nat) : List Nat -> List Nat
  | [] => acc
  | x :: xs => if x > 2 then collectBig (x :: acc) xs else collectBig acc xs

#eval collect [] [1, 2, 3]
#eval collect [9] [1, 2, 3]
#eval collectBig [] [5, 1, 4, 2, 3]
#eval collect [] (collect [] [1, 2, 3])
