def laneBill (rows : List (Nat × Nat × Nat)) : Nat :=
  match rows with
  | [] => 0
  | (a, b, _) :: rest =>
    let advance := fun (state : Nat × Nat × Nat × Nat) (row : Nat × Nat × Nat) =>
      let (left, right, freeLeft, freeRight) := state
      let (x, y, fee) := row
      (x + min left (right + fee), y + min right (left + fee),
       x + min freeLeft right, y + min freeRight left)
    let (_, _, freeLeft, freeRight) := rest.foldl advance (a, b, a, b)
    min freeLeft freeRight
