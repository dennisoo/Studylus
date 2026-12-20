def clearedTotals (events : List (Option (Bool × Nat))) (first second : Nat) : List Nat :=
  if first == second then []
  else
    let rec scan (left : List (Option (Bool × Nat))) (last : Option Bool)
        (sum : Nat) (a b : Bool) : List Nat :=
      match left with
      | [] => []
      | none :: rest =>
        if a && b then sum :: scan rest none 0 false false else scan rest none 0 false false
      | some (tag, price) :: rest =>
        if last == some tag then scan rest (some tag) price (price == first) (price == second)
        else scan rest (some tag) (sum + price) (a || price == first) (b || price == second)
    scan events none 0 false false
