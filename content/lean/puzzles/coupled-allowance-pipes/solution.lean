def recordGrants (budget : Nat) (requests : List Nat) : List Nat × Nat :=
  let rec scan (left : Nat) (pending : List Nat) : List Nat × Nat :=
    match pending with
    | [] => ([], left)
    | request :: tail =>
      let offered := min left request
      if request - offered > offered then ([], left)
      else
        let (grants, final) := scan (left - offered) tail
        (offered :: grants, final)
  scan budget requests
