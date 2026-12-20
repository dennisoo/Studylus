def countOf (target : Nat) (xs : List Nat) : Nat :=
  match xs with
  | [] => 0
  | x :: rest => if x == target then 1 + countOf target rest else countOf target rest
