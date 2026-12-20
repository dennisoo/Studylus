def closestRate (quantity target thresholdMax rateMax : Nat) : Nat × Nat × Nat := Id.run do
  let invoice := fun threshold rate =>
    let first := min quantity threshold
    rate * first / 3 + (rate * (quantity - first) + 1) / 2
  let rec firstRate (fuel threshold wanted low high : Nat) : Nat :=
    match fuel with
    | 0 => low
    | fuel + 1 =>
      if low ≥ high then low
      else
        let mid := (low + high) / 2
        if invoice threshold mid ≥ wanted then firstRate fuel threshold wanted low mid
        else firstRate fuel threshold wanted (mid + 1) high
  let mut best := (0, 1, invoice 0 1)
  let mut distance := (Int.ofNat best.2.2 - Int.ofNat target).natAbs
  for threshold in [:thresholdMax + 1] do
    let crossing := firstRate 10 threshold target 1 (rateMax + 1)
    let lowRate := if crossing > 1 then
      firstRate 10 threshold (invoice threshold (crossing - 1)) 1 crossing
      else 1
    for rate in [lowRate, crossing] do
      if rate ≤ rateMax then
        let amount := invoice threshold rate
        let error := (Int.ofNat amount - Int.ofNat target).natAbs
        if error < distance then
          best := (threshold, rate, amount)
          distance := error
  return best
