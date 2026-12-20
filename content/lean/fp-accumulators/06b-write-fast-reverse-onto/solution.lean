-- Step 1
def reverseOnto {α : Type} (acc : List α) (xs : List α) : List α :=
  match xs with
  | [] => acc
  | x :: rest => reverseOnto (x :: acc) rest

-- Step 2
def fastReverse {α : Type} (xs : List α) : List α :=
  reverseOnto [] xs

-- Step 3
def countUp (n : Nat) : List Nat :=
  go [] n
where
  go (acc : List Nat) : Nat -> List Nat
    | 0 => acc
    | k + 1 => go (k :: acc) k
