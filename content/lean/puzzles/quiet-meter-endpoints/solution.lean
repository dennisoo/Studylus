def meterOdds (start stop : Nat) : Int :=
  if start % 2 == stop % 2 then 0
  else
    let count := ((max start stop + 1) / 2) - (min start stop / 2)
    if start < stop then Int.ofNat count else -Int.ofNat count
