def baySelections (ops : List (Nat × Nat × Int)) (exposed visible target : Nat) : Nat := 
  let rec search (todo : List (Nat × Nat × Int)) (kind count : Nat) : Nat :=
    match todo with
    | [] => if count == target then 1 else 0
    | (need,next,change) :: rest =>
      let skip := search rest kind count
      let total := Int.ofNat count+change
      if kind == need && total >= 0 then skip+search rest next total.toNat else skip
  search ops exposed visible
