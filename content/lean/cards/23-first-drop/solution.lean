def firstDrop (readings : List Int) : Option (Int × Int) :=
  let rec scan (prev : Int) (left : List Int) : Option (Int × Int) :=
    match left with
    | [] => none
    | x :: xs => if x < prev then some (prev, x) else scan x xs
  match readings with
  | [] => none
  | x :: xs => scan x xs
