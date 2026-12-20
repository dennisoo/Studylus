def seamAt (text : String) : Option Nat :=
  let n := text.length
  let rec scan (i : Nat) (quoted : Bool) (best : Option (Nat × Nat)) :
      List Char -> Option Nat
    | [] => best.map Prod.snd
    | c :: tail =>
      let right := n - i - 1
      let gap := (right - i) + (i - right)
      let next := if c == '|' && !quoted && best.all (fun b => gap < b.1)
        then some (gap, i) else best
      scan (i+1) (if c == '"' then !quoted else quoted) next tail
  scan 0 false none text.toList
