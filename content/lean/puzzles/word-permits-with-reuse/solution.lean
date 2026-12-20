def permitWords (words permits : List String) : List String :=
  let rec apply (word : String) (available : List String) : String × List String :=
    match available with
    | [] => (word, [])
    | permit :: tail =>
      if !permit.isEmpty && permit.toList.isPrefixOf word.toList then
        (String.ofList (word.toList.drop permit.toList.length), tail)
      else
        let (output, remaining) := apply word tail
        (output, permit :: remaining)
  let rec scan (remaining free : List String) : List String :=
    match remaining with
    | [] => []
    | word :: tail =>
      if word == "|" then word :: scan tail permits
      else
        let (output, next) := apply word free
        output :: scan tail next
  scan words permits
