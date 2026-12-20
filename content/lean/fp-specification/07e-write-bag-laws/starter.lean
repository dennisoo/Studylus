-- A bag is a list of numbers. The order does not matter, but a number can be in it many times.
-- Given: a correct bag.
def bagAdd (x : Nat) (b : List Nat) : List Nat := x :: b
def bagRemove (x : Nat) (b : List Nat) : List Nat := b.erase x
def bagCount (x : Nat) (b : List Nat) : Nat := b.count x

-- Step 1
def emptyLaw (count : Nat -> List Nat -> Nat) (x : Nat) : Bool :=
  sorry

-- Step 2
def addLaws (add : Nat -> List Nat -> List Nat) (count : Nat -> List Nat -> Nat) (x y : Nat) (b : List Nat) : Bool :=
  sorry

-- Step 3
def removeLaws (remove : Nat -> List Nat -> List Nat) (count : Nat -> List Nat -> Nat) (x y : Nat) (b : List Nat) : Bool :=
  sorry

-- Step 4
def bagOk (add : Nat -> List Nat -> List Nat) (remove : Nat -> List Nat -> List Nat)
    (count : Nat -> List Nat -> Nat) (x y : Nat) (b : List Nat) : Bool :=
  sorry
