def pagePlan (skills : List Nat) (pages : List (Nat × List Nat)) : Option (Nat × Nat) := 
  let rec search (todo : List (Nat × List Nat)) (held : List Nat)
      (last : Option (List Nat)) (cost : Nat) : List Nat :=
    match todo with
    | [] => if skills.all held.contains then [cost] else []
    | (price,tags) :: rest =>
      let skip := search rest held last cost
      if last.all (fun earlier => earlier.any tags.contains) then
        skip ++ search rest (held++tags) (some tags) (cost+price)
      else skip
  let scores := search pages [] none 0
  scores.min?.map (fun n => (n,scores.count n))
