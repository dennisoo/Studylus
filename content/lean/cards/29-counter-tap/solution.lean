def counterTap (amount : Nat) : Nat -> Nat × Nat :=
  fun current => (current, current + amount)
