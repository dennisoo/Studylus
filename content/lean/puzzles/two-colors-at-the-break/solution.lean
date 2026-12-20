def firstColorBreak (text : String) (first second : Char) : Option Nat := Id.run do
  let chars := text.toList.toArray
  let mut a := 0
  let mut b := 0
  for i in [:chars.size] do
    let c := chars[i]!
    if c == '|' then
      let next := chars[i + 1]?
      if a > 0 && a == b && next.isSome && next != some '|' then return some i
      a := 0
      b := 0
    else if c == first then a := a + 1
    else if c == second then b := b + 1
  return none
