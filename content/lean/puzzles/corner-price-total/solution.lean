def cornerQuote (nw ne sw se tolerance : Nat) : Option (Nat × Nat) :=
  let pair := fun a b => if max a b - min a b ≤ tolerance then some (a + b) else none
  match pair nw se, pair ne sw with
  | none, none => none
  | some price, none => some (1, price)
  | none, some price => some (2, price)
  | some a, some b => if a ≥ b then some (1, a) else some (2, b)
