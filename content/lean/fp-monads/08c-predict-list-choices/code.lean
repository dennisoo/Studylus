instance : Monad List where
  pure x := [x]
  bind xs f := xs.flatMap f

def onlyIf (b : Bool) : List Unit := if b then [()] else []

def sums : List Nat := do
  let x <- [1, 2]
  let y <- [10, 20]
  pure (x + y)

def noSecond : List Nat := do
  let x <- ([] : List Nat)
  let y <- [1, 2]
  pure (x + y)

def smallerThan : List (Nat × Nat) := do
  let n <- [1, 2, 3]
  let k <- List.range n
  pure (n, k)

def evens : List Nat := do
  let x <- [1, 2, 3, 4]
  onlyIf (x % 2 == 0)
  pure (x * 10)

def swapped : List Nat := do
  let y <- [10, 20]
  let x <- [1, 2]
  pure (x + y)

#eval sums
#eval noSecond
#eval smallerThan
#eval evens
#eval swapped
