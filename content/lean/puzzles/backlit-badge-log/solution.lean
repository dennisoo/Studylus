def badgeBands (cap : Nat) (readings : List (Nat × Nat)) : List (Nat × Nat) := 
  let (_,out) := readings.foldl (fun (bands,out) (id,value) =>
    let band := if value < cap then 0 else if value == cap then 1 else 2
    let prev := (bands.find? (fun p => p.1 == id)).map Prod.snd |>.getD 0
    if band == prev then (bands,out)
    else ((id,band)::bands,(id,band)::out)) (([] : List (Nat × Nat)),[])
  out.reverse
