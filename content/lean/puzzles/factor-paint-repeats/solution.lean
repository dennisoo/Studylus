def traceLead (runs : List (Nat × Int)) : Nat :=
  let duration : Int := (runs.map Prod.fst).sum
  let finish := (runs.map fun (n,s) => (n : Int)*s).sum
  let rec sweep : List (Nat × Int) → Int → Nat
    | [], _ => 0
    | (n,s)::rest, a =>
      let step := duration*s-finish
      let last := a+(n : Int)*step
      let score : Int :=
        if step > 0 then
          let c : Int := n - min n ((-a)/step).toNat
          c*(2*last-(c-1)*step)/2
        else if step < 0 then
          let c : Int := min n ((a-1)/(-step)).toNat
          c*(2*a+(c+1)*step)/2
        else (n : Int)*max a 0
      score.toNat + sweep rest last
  sweep runs 0
