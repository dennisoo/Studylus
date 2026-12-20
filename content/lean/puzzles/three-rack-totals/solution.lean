def thirdRack (total first second : Int) : Option Int :=
  let tally := total - first - second
  if min first second ≤ tally && tally ≤ max first second then some tally else none
