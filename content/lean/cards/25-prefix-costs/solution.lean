def prefixCosts (costs : List Int) : List Int :=
  let rec walk (left : List Int) (total : Int) (out : List Int) : List Int :=
    match left with
    | [] => out.reverse
    | cost :: rest =>
      let next := total + cost
      walk rest next (next :: out)
  walk costs 0 []
