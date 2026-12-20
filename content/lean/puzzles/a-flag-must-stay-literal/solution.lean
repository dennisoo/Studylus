def protectFlag (text : String) (flag : Nat) : Option Nat := Id.run do
  let chars := text.toList
  if flag ≥ chars.length || chars[flag]? == some '.' then return none
  let high := chars.length + 1
  let mut best := #[0, high, high, high]
  for (c, i) in chars.zipIdx do
    let kind := if i == flag then 3 else if c == '.' then 2 else 1
    let mut next := Array.replicate 4 high
    for prev in [:4] do
      if i != flag then next := next.set! prev (min next[prev]! (best[prev]! + 1))
      if !((prev == 2 && (kind == 2 || kind == 3)) || (prev == 3 && kind == 2)) then
        next := next.set! kind (min next[kind]! best[prev]!)
    best := next
  return best.toList.min?
