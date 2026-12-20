def ticketPrice (age : Nat) (isStudent : Bool) : Nat :=
  if age < 6 then 0
  else if age < 18 then 8
  else if age >= 65 || isStudent then 10
  else 15
