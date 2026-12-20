def sealedPairs (redMax blueMax floor limit : Nat) (oddSlack : Bool) : Nat :=
  ((List.range (redMax + 1)).map fun red =>
    let fixed := red * 3
    if fixed > limit || ((limit - fixed) % 2 == 1) != oddSlack then 0
    else
      let first := (floor - fixed + 1) / 2
      let last := min blueMax ((limit - fixed) / 2)
      last + 1 - first).sum
