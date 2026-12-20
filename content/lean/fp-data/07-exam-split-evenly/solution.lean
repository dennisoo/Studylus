def splitEvenly (total people : Nat) : Option Nat :=
  if people == 0 || total % people != 0 then none else some (total / people)
