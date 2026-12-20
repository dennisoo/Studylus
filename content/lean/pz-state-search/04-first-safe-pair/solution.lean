def firstSafe (limit : Nat) (left right : List Nat) : Option (Nat × Nat) :=
  left.findSome? (fun a =>
    (right.find? (fun b => decide (a + b <= limit))).map (fun b => (a, b)))
