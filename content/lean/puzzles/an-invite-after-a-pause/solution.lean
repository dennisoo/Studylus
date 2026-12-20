def repeatInvite (invites : List (Option (String × String))) : List String :=
  let rec scan (remaining : List (Option (String × String))) (previous : Option String) :
      List String :=
    match remaining with
    | [] => []
    | none :: tail => scan tail none
    | some (a, b) :: tail =>
      let rest := scan tail (some b)
      if previous == some a || previous == some b then b :: rest else rest
  scan invites none
