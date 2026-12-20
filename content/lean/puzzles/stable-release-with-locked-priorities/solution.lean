def bestRelease (left right : List Nat) (cap : Nat) : Option (List Nat) :=
  let rec choose (fuel : Nat) (a b : List Nat) (lastLeft : Bool) (run : Nat) :
      Option (List Nat) :=
    match fuel, a, b with
    | _, [], [] => some []
    | 0, _, _ => none
    | fuel + 1, _, _ =>
      let leftChoice := match a with
        | [] => none
        | value :: rest =>
          let nextRun := if lastLeft then run + 1 else 1
          if nextRun ≤ cap then (choose fuel rest b true nextRun).map (value :: ·)
          else none
      let rightChoice := match b with
        | [] => none
        | value :: rest =>
          let nextRun := if lastLeft then 1 else run + 1
          if nextRun ≤ cap then (choose fuel a rest false nextRun).map (value :: ·)
          else none
      match leftChoice, rightChoice with
      | none, other | other, none => other
      | some x, some y => some (if compare x y == .gt then y else x)
  choose (left.length + right.length) left right false 0
