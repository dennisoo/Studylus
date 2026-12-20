def winningStamp (lower upper first second : Nat) : Option Nat :=
  let (a, b) := (List.range' lower (upper + 1 - lower)).foldl (fun (a, b) n =>
    if n / 10 % 2 == 1 && n % 10 == first then (a + 1, b)
    else if n / 10 % 2 == 0 && n % 10 == second then (a, b + 1)
    else (a, b)) ((0, 0) : Nat × Nat)
  if a > b then some first else if b > a then some second else none
