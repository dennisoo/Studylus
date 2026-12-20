structure Cell where
  private mk ::
  private r : Nat
  private c : Nat
  deriving Repr, BEq, Ord

namespace Cell

def row (x : Cell) : Nat := x.r

def col (x : Cell) : Nat := x.c

def make? (row col : Nat) : Option Cell :=
  if row < 4 && col < 5 then some (Cell.mk row col) else none

instance : ToString Cell where
  toString x := "(" ++ toString x.r ++ "," ++ toString x.c ++ ")"

def step (x : Cell) (dr dc : Int) : Option Cell :=
  let r := Int.ofNat x.r + dr
  let c := Int.ofNat x.c + dc
  if r < 0 || c < 0 then none else make? r.toNat c.toNat

def neighbours (x : Cell) : List Cell :=
  [x.step (-1) 0, x.step 1 0, x.step 0 (-1), x.step 0 1].filterMap (fun o => o)

def distance (a b : Cell) : Nat :=
  (Int.ofNat a.r - Int.ofNat b.r).natAbs + (Int.ofNat a.c - Int.ofNat b.c).natAbs

end Cell
