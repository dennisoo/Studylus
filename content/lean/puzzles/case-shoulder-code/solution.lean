def shoulders (text : String) (index : Nat) : Nat :=
  let chars := text.toList
  let code := fun c => if Char.isUpper c then 2 else if Char.isLower c then 1 else 0
  if index >= chars.length then 0 else
    let left := if index == 0 then 0 else (chars[index - 1]?).elim 0 code
    10 * left + (chars[index + 1]?).elim 0 code
