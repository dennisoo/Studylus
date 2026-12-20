def soloSlices (labels : List Nat) : Nat :=
  Id.run do
    let mut oldA := 0
    let mut lastA := 0
    let mut oldB := 0
    let mut lastB := 0
    let mut total := 0
    for (x, i) in labels.zipIdx do
      if x == 1 then
        oldA := lastA
        lastA := i + 1
      if x == 2 then
        oldB := lastB
        lastB := i + 1
      let waysA := lastA - oldA
      let waysB := lastB - oldB
      total := total + (max waysA waysB - min waysA waysB)
    return total
