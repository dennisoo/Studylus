def taggedShift (target : Nat) : Nat × Nat × Nat :=
  if target == 0 then (0, 0, 0)
  else
    let completed (block : Nat) := block * (block + 2)
    let rec bisect (fuel low high : Nat) : Nat :=
      match fuel with
      | 0 => low
      | fuel + 1 =>
        if low ≥ high then low
        else
          let middle := (low + high) / 2
          if completed middle ≥ target then bisect fuel low middle
          else bisect fuel (middle + 1) high
    let block := bisect 32 1 target
    let prior := completed (block - 1)
    if target ≤ prior + block then (3 * block - 2, prior + 1, prior + block)
    else (3 * block - 1, prior + block + 1, completed block)
