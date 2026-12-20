def pressureSpans (fields : List String) : List (Option Nat) :=
  let rec cover (need : List Char) (rest : List String) (taken : Nat) : Option Nat :=
    if need.isEmpty then some taken
    else match rest with
      | [] => none
      | field :: tail =>
        let next := field.toList.foldl (fun pending c => pending.erase c) need
        cover next tail (taken + 1)
  let rec all : List String → List (Option Nat)
    | [] => []
    | field :: tail => cover field.toList tail 0 :: all tail
  all fields
