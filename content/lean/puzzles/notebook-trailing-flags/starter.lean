def tailFlags (rows : List String) : List Bool :=
  rows.map fun row =>
    match ((row.toList.filter (· != ' ')).reverse).take 2 with
    | [b, a] => (a.isAlpha && b.isDigit)
    | _ => false
