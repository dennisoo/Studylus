def gapOrder (left right : String) : Int :=
  let key := fun (s : String) =>
    let cs := s.toList
    let pos := (cs.takeWhile (· != ' ')).length
    let width := ((cs.drop pos).takeWhile (· == ' ')).length
    let scale := max left.length right.length + 1
    let major := if width == 0 then scale else width
    major * scale + (if width == 0 then 0 else pos)
  match compare (key left) (key right) with
  | .lt => -1
  | .eq => 0
  | .gt => 1
