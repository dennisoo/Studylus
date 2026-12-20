def fewestCassettes (needA needB needTotal mixedMax : Nat) : Nat :=
  let options := (List.range (mixedMax + 1)).map fun mixed =>
    let a := (needA - mixed + 1) / 2
    let b := (needB - mixed + 2) / 3
    let extra := (needTotal - (2 * a + 3 * b + 2 * mixed) + 2) / 3
    a + b + mixed + extra
  options.foldl min (needA + needB + needTotal)
