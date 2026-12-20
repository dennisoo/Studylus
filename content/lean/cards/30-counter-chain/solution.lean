def counterChain (first second : Nat -> Nat × Nat) : Nat -> (Nat × Nat) × Nat :=
  fun start =>
    let (a, middle) := first start
    let (b, finish) := second middle
    ((a, b), finish)
