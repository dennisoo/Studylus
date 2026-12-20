def pauseTicks (ops : List Bool) (spans : List (Nat × Nat)) : List Nat :=
  let table := ops.foldl (fun (a : Array (Bool × Nat × Nat)) flip =>
    let (running, on, off) := a.back?.getD (true, 0, 0)
    if flip then a.push (!running, on, off)
    else if running then a.push (true, on + 1, off)
    else a.push (false, on, off + 1)) #[(true, 0, 0)]
  let last := table.back?.getD (true, 0, 0)
  spans.map (fun (first, stop) =>
    let (running, x, y) := table.getD first last
    let (_, a, b) := table.getD stop last
    if running then a - x else b - y)
