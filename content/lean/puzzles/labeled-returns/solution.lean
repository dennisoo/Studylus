def returnLabels (words : List String) : List String :=
  let rec scan (rest : List String) (prevFirst prevLast : Option Char) : List String :=
    match rest with
    | [] => []
    | word :: tail =>
      let first := word.toList.head?
      let last := word.toList.getLast?
      let later := scan tail first last
      if first.isSome && first == prevLast && last != prevFirst then word :: later else later
  scan words none none
