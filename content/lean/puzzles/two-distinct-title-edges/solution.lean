def edgeChecks (title : String) (mark : Char) : Nat :=
  let cs := title.toList
  let pairs := (cs.zip cs.reverse).take (cs.length / 2)
  (pairs.filter fun (a,b) => (a == mark) != (b == mark)).length
