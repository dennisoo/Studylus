def stickyReading (start modulus : Nat) : Option (Nat × Nat) :=
  if modulus == 0 then none else Id.run do
    let mut reading := start % modulus
    let mut seen := Array.replicate modulus false
    for index in [:modulus + 1] do
      if seen[reading]! then return some (index, reading)
      seen := seen.set! reading true
      reading := (if reading % 2 == 0 then reading + 2 else 2 * reading + 1) % modulus
    return none
