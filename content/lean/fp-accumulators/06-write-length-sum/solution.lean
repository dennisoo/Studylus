def myLength (xs : List Nat) : Nat :=
  go 0 xs
where
  go (acc : Nat) : List Nat -> Nat
    | [] => acc
    | _ :: rest => go (acc + 1) rest

def mySum (xs : List Nat) : Nat :=
  go 0 xs
where
  go (acc : Nat) : List Nat -> Nat
    | [] => acc
    | x :: rest => go (acc + x) rest
