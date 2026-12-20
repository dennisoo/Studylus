def pastePanes (base overlay : List (List (Option Nat))) : Sum (Nat × Nat) (List (List (Option Nat))) := Id.run do
  let rows := max base.length overlay.length
  let mut output := #[]
  for r in List.range rows do
    let a := base[r]?.getD []
    let b := overlay[r]?.getD []
    let mut row := #[]
    for c in List.range (max a.length b.length) do
      let left := (a[c]?).join
      let right := (b[c]?).join
      if left.isSome && right.isSome && left != right then return .inl (r,c)
      row := row.push (left.orElse (fun _ => right))
    output := output.push row.toList
  return .inr output.toList
