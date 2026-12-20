def lastValidRawSlot (readings : List Int) (lower upper : Int) : Option Nat :=
  let rec scan (remaining : List Int) (index : Nat) (latest : Option Nat) : Option Nat :=
    match remaining with
    | [] => latest
    | value :: rest =>
      let nextLatest :=
        if lower ≤ value && value ≤ upper && rest.headD 0 == 0 then some index
        else latest
      scan rest (index + 1) nextLatest
  scan readings 0 none
