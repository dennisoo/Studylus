-- A bag is a list of numbers. The order does not matter, but a number can be in it many times.
-- Given: a correct bag.
def bagAdd (x : Nat) (b : List Nat) : List Nat := x :: b
def bagRemove (x : Nat) (b : List Nat) : List Nat := b.erase x
def bagCount (x : Nat) (b : List Nat) : Nat := b.count x

-- Step 1
def emptyLaw (count : Nat -> List Nat -> Nat) (x : Nat) : Bool :=
  count x [] == 0

-- Step 2
def addLaws (add : Nat -> List Nat -> List Nat) (count : Nat -> List Nat -> Nat) (x y : Nat) (b : List Nat) : Bool :=
  count x (add x b) == count x b + 1 && (y == x || count y (add x b) == count y b)

-- Step 3
def removeLaws (remove : Nat -> List Nat -> List Nat) (count : Nat -> List Nat -> Nat) (x y : Nat) (b : List Nat) : Bool :=
  count x (remove x b) == count x b - 1 && (y == x || count y (remove x b) == count y b)

-- Step 4
def bagOk (add : Nat -> List Nat -> List Nat) (remove : Nat -> List Nat -> List Nat)
    (count : Nat -> List Nat -> Nat) (x y : Nat) (b : List Nat) : Bool :=
  emptyLaw count x && addLaws add count x y b && removeLaws remove count x y b
