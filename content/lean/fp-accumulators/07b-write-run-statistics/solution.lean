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
  { count := 0, total := 0, smallest := none, largest := none, last := none, run := 0, longest := 0 }

-- Step 2
def Stats.add (s : Stats) (x : Int) : Stats :=
  let run :=
    match s.last with
    | some p => if p < x then s.run + 1 else 1
    | none => 1
  let lo :=
    match s.smallest with
    | some m => min m x
    | none => x
  let hi :=
    match s.largest with
    | some m => max m x
    | none => x
  { count := s.count + 1, total := s.total + x, smallest := some lo, largest := some hi,
    last := some x, run := run, longest := max s.longest run }

-- Step 3
def Stats.addAll (s : Stats) (xs : List Int) : Stats :=
  match xs with
  | [] => s
  | x :: rest => Stats.addAll (s.add x) rest

-- Step 4
def Stats.report (s : Stats) : Report :=
  let spread :=
    match s.smallest, s.largest with
    | some lo, some hi => (hi - lo).toNat
    | _, _ => 0
  { count := s.count, total := s.total, spread := spread, longestRise := s.longest }

-- Step 5
def analyse (xs : List Int) : Report :=
  (Stats.addAll Stats.empty xs).report

-- Step 6
def Report.render (r : Report) : String :=
  toString r.count ++ " values, total " ++ toString r.total ++ ", spread " ++ toString r.spread ++ ", longest rise " ++ toString r.longestRise
