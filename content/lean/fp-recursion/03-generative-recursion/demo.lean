def digitSum (n : Nat) : Nat :=
  if n < 10 then n else n % 10 + digitSum (n / 10)

#eval digitSum 472
#eval digitSum 7
