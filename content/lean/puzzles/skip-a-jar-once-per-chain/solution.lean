def bestJarChain (jars : List (Nat × Nat)) : Option (Nat × Nat) := Id.run do
  let cards := jars.toArray
  let mut lengths : Array (Nat × Nat) := #[]
  let mut answer := none
  let mut best := 0
  for i in [:cards.size] do
    let mut clean := 1
    let mut flexible := 1
    for j in [:i] do
      let previous := lengths[j]!
      if cards[j]!.2 == cards[i]!.1 then
        clean := max clean (previous.1 + 1)
        flexible := max flexible (previous.2 + 1)
      else
        flexible := max flexible (previous.1 + 1)
    lengths := lengths.push (clean, flexible)
    if flexible > best then
      best := flexible
      answer := some (best, i)
  return answer
