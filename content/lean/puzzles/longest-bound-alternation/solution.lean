def missingTile (start goal : Nat) (tiles : List (Nat × Nat)) : Nat :=
  let walk := fun (atPin : Nat) (t : Nat × Nat) =>
    if atPin == t.1 then some t.2 else if atPin == t.2 then some t.1 else none
  let right := tiles.foldr (fun t (needs : List (Option Nat)) =>
    (needs.headD none >>= fun x => walk x t) :: needs) [some goal]
  let pairs := tiles.zip right.tail
  let (_, count) := pairs.foldl (fun (s : Option Nat × Nat) (p : (Nat × Nat) × Option Nat) =>
    (s.1 >>= (fun x => walk x p.1), s.2 + if s.1.isSome && s.1 == p.2 then 1 else 0))
    (some start, 0)
  count
