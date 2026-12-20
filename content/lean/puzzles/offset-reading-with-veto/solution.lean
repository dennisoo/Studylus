def safeOffset (value offset low high veto : Int) : Option Int :=
  let proposal := value + offset
  let chosen := if proposal == veto then value - offset else proposal
  if low ≤ chosen && chosen ≤ high && chosen != veto then some chosen else none
