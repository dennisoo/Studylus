def spillWidths (source target : String) : List Nat := Id.run do
  let src := source.toList
  let dst := target.toList
  let combined := ((dst.map some) ++ [none] ++ (src.map some)).toArray
  let mut z := Array.replicate combined.size 0
  let mut low := 0
  let mut high := 0
  for i in [1:combined.size] do
    let mut matched := if i < high then min (high - i) z[i - low]! else 0
    while i + matched < combined.size && combined[matched]? == combined[i + matched]? do
      matched := matched + 1
    z := z.set! i matched
    if i + matched > high then
      low := i
      high := i + matched
  let qualifies := fun chars =>
    let (closed, openMark) := chars.foldl (fun (n, current) char =>
      if char == '|' then (if current then n + 1 else n, false)
      else (n, current || char == '!')) (0, false)
    (closed + if openMark then 1 else 0) == 1
  let widths := List.range' 1 (min src.length dst.length)
  return widths.filter (fun width =>
    z[combined.size - width]! ≥ width && qualifies (src ++ dst.drop width))
