def gapCredit (values : List Int) : Option Int := Id.run do
  let data := values.toArray
  let mut best : Option Int := none
  for start in [:data.size] do
    let mut total : Int := 0
    let mut bestChange : Option Int := none
    for finish in [start:data.size] do
      total := total + data[finish]!
      if finish ≥ start + 2 then
        let change := -data[finish - 1]! - Int.ofNat (data[finish]! - data[finish - 2]!).natAbs
        bestChange := some (max (bestChange.getD change) change)
        let score := total + bestChange.getD change
        best := some (max (best.getD score) score)
  return best
