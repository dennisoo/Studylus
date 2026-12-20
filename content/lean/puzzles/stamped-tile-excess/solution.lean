def matchingWheels (first second : Nat) : Nat :=
  let rec roll : Nat → Nat → Nat → Nat
    | 0, _, _ => 0
    | fuel+1, a, b =>
      (if a%10 == b%10 then 1 else 0) +
        (if a < 10 || b < 10 then 0 else roll fuel (a/10) (b/10))
  roll 6 first second
