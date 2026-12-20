structure Stats where
  count : Nat
  total : Int
  smallest : Option Int
  largest : Option Int
  last : Option Int
  run : Nat
  longest : Nat
  deriving Repr, BEq

structure Report where
  count : Nat
  total : Int
  spread : Nat
  longestRise : Nat
  deriving Repr, BEq

-- Step 1
def Stats.empty : Stats :=
  sorry

-- Step 2
def Stats.add (s : Stats) (x : Int) : Stats :=
  sorry

-- Step 3
def Stats.addAll (s : Stats) (xs : List Int) : Stats :=
  sorry

-- Step 4
def Stats.report (s : Stats) : Report :=
  sorry

-- Step 5
def analyse (xs : List Int) : Report :=
  sorry

-- Step 6
def Report.render (r : Report) : String :=
  sorry
