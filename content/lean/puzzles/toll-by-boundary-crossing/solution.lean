def turnTolls (fees : List (List Nat)) : Nat := 
  let h := fees.length
  let w := (fees.headD []).length
  let rec walk (fuel r c : Nat) (prior : Option Bool) (turned unused : Bool) : Option Nat :=
    match fuel with
    | 0 => if r+1 == h && c+1 == w then some 0 else none
    | n+1 =>
      let choices := [true,false].flatMap fun right =>
        let y := r + (!right).toNat
        let z := c + right.toNat
        if let some fee := fees[y]?.bind (fun line => line[z]?) then
          let turns := prior.isSome && prior != some right
          let ordinary := (walk n y z (some right) turns unused).map (fun value =>
            value + (if turns then fee else 0))
          let waived := if turns && turned && unused then walk n y z (some right) turns false else none
          ordinary.toList ++ waived.toList
        else []
      choices.min?
  (walk (h+w-2) 0 0 none false true).getD 0
