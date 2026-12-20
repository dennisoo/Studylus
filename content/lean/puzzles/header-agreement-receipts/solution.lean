def headerMismatch (left right : List String) : Option Nat :=
  let clean := fun (field : String) => field.toList.map (fun c => if c.isDigit then '0' else c)
  ((left.zip right).zipIdx).findSome? fun ((a, b), index) =>
    if a != b && clean a == clean b then some index else none
