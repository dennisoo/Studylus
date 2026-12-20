def doubleSteps (marks : List Int) : List Int :=
  let rec go : List Int → List Int
    | x :: y :: z :: rest =>
      let later := go (y :: z :: rest)
      if x != y && z - y == 2 * (y - x) then y :: later else later
    | _ => []
  go marks
