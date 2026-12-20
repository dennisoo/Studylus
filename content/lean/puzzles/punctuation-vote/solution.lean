def voteField (fields : List String) (wanted : Char) : Option Nat :=
  (fields.zipIdx).findSome? fun (field, i) =>
    let letters := field.toList.filter Char.isAlpha
    let vote := if field.toList.count '?' % 2 == 0 then letters.head? else letters.getLast?
    if vote == some wanted then some i else none
