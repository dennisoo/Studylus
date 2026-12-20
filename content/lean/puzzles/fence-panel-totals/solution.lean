def fenceFit (span panels gap : Nat) : Option (Nat × Nat) :=
  if panels == 0 then none else
    let net := span - (panels-1)*gap
    let width := net/panels
    let wide := net%panels
    if width > 0 && wide ≤ panels/2 then some (width, wide) else none
