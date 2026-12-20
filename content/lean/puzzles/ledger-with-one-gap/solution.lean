def soleShelf (stock used last : Nat) (shelves : List (Nat × Nat × Nat)) : Option Nat :=
  if used > stock then none
  else match shelves.filter (fun (label, low, high) =>
    label != last && low ≤ stock - used && stock - used ≤ high) with
    | [only] => some only.1
    | _ => none
