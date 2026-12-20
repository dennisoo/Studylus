-- Given: is the list in ascending order? (Equal neighbours are fine.)
def isSorted : List Nat -> Bool
  | x :: y :: rest => x <= y && isSorted (y :: rest)
  | _ => true

-- Given: a correct insert into a sorted list.
def insertSorted (x : Nat) : List Nat -> List Nat
  | [] => [x]
  | y :: ys => if x <= y then x :: y :: ys else y :: insertSorted x ys

-- Step 1
def insertOk (f : Nat -> List Nat -> List Nat) (x : Nat) (xs : List Nat) : Bool :=
  let r := f x xs
  !isSorted xs || (isSorted r && r.isPerm (x :: xs))

-- Step 2
def insertAllOk (f : Nat -> List Nat -> List Nat) (xs : List Nat) : Bool :=
  let built := xs.foldl (fun acc y => f y acc) []
  isSorted built && built.isPerm xs
