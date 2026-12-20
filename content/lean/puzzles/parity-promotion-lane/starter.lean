def promotedLane (cards : List (Nat × Bool)) : List Nat :=
  let indexed := cards.zipIdx
  let promoted := indexed.filter (fun (item, _) => item.2)
  let eligible := (promoted.filter (fun (_, i) => i % 2 != 0)).map (fun r => r.1.1)
  let rec refill (left : List ((Nat × Bool) × Nat)) (reversed : List Nat) : List Nat :=
    match left with
    | [] => []
    | ((label, _), i) :: tail =>
      if i % 2 == 0 then reversed.headD label :: refill tail (reversed.drop 1)
      else label :: refill tail reversed
  refill promoted eligible.reverse ++ ((cards.filter (fun p => !p.2)).map Prod.fst)
