def tiedStall (stalls : List (List (Nat × Nat))) : Option Nat := 
  let summaries := stalls.zipIdx.filterMap fun (offers,i) =>
    ((offers.map Prod.fst).min?).map (fun p => (i,p,(offers.map Prod.snd).max?.getD 0))
  summaries.findSome? fun (i,cheapest,best) =>
    match summaries.filter (fun (j,p,_) => j != i && p == cheapest) with
    | [(_,_,quota)] => if best > quota then some i else none
    | _ => none
