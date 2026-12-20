structure Cell where
  private mk ::
  private r : Nat
  private c : Nat
  deriving Repr, BEq

namespace Cell

def row (x : Cell) : Nat := x.r

def col (x : Cell) : Nat := x.c

def make? (row col : Nat) : Option Cell := sorry

instance : ToString Cell where
  toString x := sorry

instance : Ord Cell where
  compare a b := sorry

def step (x : Cell) (dr dc : Int) : Option Cell := sorry

def neighbours (x : Cell) : List Cell := sorry

def distance (a b : Cell) : Nat := sorry

end Cell
