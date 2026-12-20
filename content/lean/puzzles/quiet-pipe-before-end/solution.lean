def quietPipeCount (text : String) (ending : Char) : Nat :=
  let finish := fun (a b : Option Char) (count : Nat) =>
    if a != some '#' && b == some ending then count + 1 else count
  let (first, tail, total) := text.toList.foldl (fun (a, b, count) c =>
    if c == '|' then (none, none, finish a b count)
    else (a.or (some c), some c, count)) ((none, none, 0) : Option Char × Option Char × Nat)
  finish first tail total
