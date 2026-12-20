def shelfPair (hidden before after added : Nat) : Bool :=
  if before == 0 then added-hidden ≤ after && after ≤ added
  else after == before+added
