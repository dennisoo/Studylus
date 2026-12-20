def bondText (text : String) : String :=
  let rec scan (rest : List Char) (previous active : Option Char) : List Char :=
    match rest with
    | [] => []
    | c :: tail =>
      if c == '|' then
        let next := previous.filter (fun p => p.isAlpha)
        c :: scan tail (some c) next
      else
        let output := if active == some c then '.' else c
        output :: scan tail (some c) active
  String.ofList (scan text.toList none none)
