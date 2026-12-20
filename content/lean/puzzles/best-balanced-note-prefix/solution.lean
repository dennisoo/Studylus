import Std

def wideNote (text : String) (first second witness : Char) : Nat := Id.run do
  let mut earliest : Std.HashMap Int Nat := ({} : Std.HashMap Int Nat).insert 0 0
  let mut balance := (0 : Int)
  let mut latest : Option Nat := none
  let mut best := 0
  for (c, index) in text.toList.zipIdx do
    if c == ';' then
      earliest := ({} : Std.HashMap Int Nat).insert 0 (index + 1)
      balance := 0
      latest := none
    else
      if c == first then balance := balance + 1
      else if c == second then balance := balance - 1
      if c == witness then latest := some index
      if let some start := earliest[balance]? then
        if latest.any (fun mark => start ≤ mark) then best := max best (index + 1 - start)
      else earliest := earliest.insert balance (index + 1)
  return best
