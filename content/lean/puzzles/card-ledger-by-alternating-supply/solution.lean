def balancedLedger (cards : List (Bool × Int)) : Option Int := Id.run do
  let data := cards.toArray
  let n := data.size
  let improve := fun (old : Option Int) value => some (max (old.getD value) value)
  let mut starts := Array.replicate n none
  let mut ends := Array.replicate n none
  for i in [:n] do
    let mut balance := (0 : Int)
    let mut score := (0 : Int)
    for j in [i:n] do
      let (color, amount) := data[j]!
      balance := balance + if color then 1 else -1
      score := score + amount
      if balance == 0 then
        starts := starts.modify i (fun value => improve value score)
        ends := ends.modify j (fun value => improve value score)
  let mut rightBest := none
  let mut before := Array.replicate n none
  for i in (List.range n).reverse do
    if let some score := starts[i]! then rightBest := improve rightBest score
    before := before.set! i rightBest
  let mut answer := none
  for i in [:n - 2] do
    if let (some a, some b) := (ends[i]!, before[i + 2]!) then
      answer := improve answer (a + b)
  return answer
