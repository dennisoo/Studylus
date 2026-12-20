inductive Shape where
  | square (side : Nat)
  | rect (width height : Nat)
  | triangle (base height : Nat)
  deriving Repr, BEq

def Shape.area (s : Shape) : Nat :=
  match s with
  | .square side => side * side
  | .rect width height => width * height
  | .triangle base height => base * height / 2
