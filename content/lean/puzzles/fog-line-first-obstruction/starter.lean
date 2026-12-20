def lastBeacon (board : List (List Nat)) (budget : Nat) : Nat :=
  let rec walk (rows : List (List Nat)) (i left previous : Nat) : Nat :=
    match rows with
    | [] => 0
    | row :: rest =>
      match row[i]? with
      | none => 0
      | some cost =>
        let charge := previous + cost
        if charge > left then 0 else 1 + walk rest (i+1) (left-charge) charge
  walk board 0 budget 0
