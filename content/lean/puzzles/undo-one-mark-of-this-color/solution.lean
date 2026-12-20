def keptMarks (events : List (Sum Nat Nat)) : List Nat :=
  let rec remove (color : Nat) : List (Nat × Nat) → List (Nat × Nat)
    | [] => []
    | pair :: rest => if pair.1 == color then rest else pair :: remove color rest
  let live := events.zipIdx.foldl (fun live (event, index) =>
    match event with
    | .inl color => (color, index) :: live
    | .inr color => remove color live) []
  live.reverse.map Prod.snd
