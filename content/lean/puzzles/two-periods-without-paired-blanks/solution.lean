def exclusiveWindows (ticks : Nat) (first second : Nat × Nat × Nat) : Nat :=
  let openAt (calendar : Nat × Nat × Nat) (i : Nat) : Bool :=
    let (period, start, duration) := calendar
    (i % period + period - start) % period < duration
  let cycle := Nat.lcm first.1 second.1
  let oneOpen := fun i => openAt first i != openAt second i
  (ticks / cycle) * (List.range cycle).countP oneOpen +
    (List.range (ticks % cycle)).countP oneOpen
