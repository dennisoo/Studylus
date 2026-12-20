def linkedLevels (start goal : Nat) (rows : List (Nat × List Nat)) : Option (List Nat) :=
  let near := fun (a b gap : Nat) => max a b - min a b <= gap
  let build := fun (row : Nat × List Nat) (paths : List (List Nat)) =>
    row.2.filterMap fun x =>
      (paths.find? (fun tail => tail.head?.any (fun y => near x y row.1))).map (x :: ·)
  match rows.reverse with
  | [] => if start == goal then some [] else none
  | (lastGap, last) :: revRest =>
    let seed : List (List Nat) := if last.contains goal then [[goal]] else []
    let (firstGap, tails) := revRest.foldl (fun (state : Nat × List (List Nat)) row =>
      (row.1, build (state.1, row.2) state.2)) (lastGap, seed)
    tails.find? fun tail => tail.head?.any (fun x => near start x firstGap)
