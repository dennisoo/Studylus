-- Step 1
def fibLike (a b : Nat) : Nat -> Nat
  | 0 => a
  | n + 1 => fibLike b (a + b) n

-- Step 2
def fib (n : Nat) : Nat :=
  fibLike 0 1 n

-- Step 3
def fibList (n : Nat) : List Nat :=
  go [] 0 1 n
where
  go (acc : List Nat) (a b : Nat) : Nat -> List Nat
    | 0 => acc.reverse
    | k + 1 => go (a :: acc) b (a + b) k
