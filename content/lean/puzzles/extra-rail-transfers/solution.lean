def quietSections (loads : List Nat) (cap : Nat) : Option Nat := Id.run do
  let data := loads.toArray
  let mut keep : Array (Option Nat) := (Array.replicate (data.size + 1) none).set! 0 (some 0)
  let mut skip : Array (Option Nat) := Array.replicate (data.size + 1) none
  let improve := fun (current candidate : Option Nat) =>
    match current, candidate with
    | none, _ => candidate
    | _, none => current
    | some a, some b => some (min a b)
  for start in [:data.size] do
    let mut total := 0
    let mut largest := 0
    for finish in [start:data.size] do
      let n := data[finish]!
      total := total + n
      largest := max largest n
      if total ≤ cap then
        keep := keep.modify (finish + 1) (fun best =>
          improve best (improve keep[start]! skip[start]!))
      else if finish > start && total - largest ≤ cap then
        skip := skip.modify (finish + 1) (fun best => improve best (keep[start]!.map (· + 1)))
  return improve keep[data.size]! skip[data.size]!
