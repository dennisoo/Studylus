def rejectReadings (start stepA stepB cap : Int) (count : Nat) : Option (Nat × Nat) := Id.run do
  let mut current := start
  let mut first := none
  let mut rejected := 0
  for n in [1:count + 1] do
    current := current + if n % 2 == 1 then stepA else stepB
    if current > cap then
      rejected := rejected + 1
      if first.isNone then first := some n
  return first.map (fun n => (n, rejected))
