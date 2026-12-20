def promoteVotes (votes : List (Option Bool)) : List Nat :=
  let rec scan (remaining : List (Option Bool)) (index : Nat) (seen : Bool) : List Nat :=
    match remaining with
    | [] => []
    | none :: rest => scan rest (index + 1) false
    | some false :: rest => scan rest (index + 1) false
    | some true :: rest =>
      let tail := scan rest (index + 1) true
      if seen then index :: tail else tail
  scan votes 0 false
