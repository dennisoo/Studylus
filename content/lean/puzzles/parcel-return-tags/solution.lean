def parcelTags (events : List (Bool × Nat)) : List (Nat × Nat) := 
  let (_,out) := events.foldl (fun (waiting,out) (arrival,id) =>
    if arrival && !waiting.any (fun p => p.1 == id) then
      let tag := (List.range (waiting.length+1)).find? (fun n => !waiting.any (fun p => p.2 == n))
        |>.getD 0
      ((id,tag)::waiting,(id,tag)::out)
    else if !arrival then (waiting.eraseP (fun p => p.1 == id),out)
    else (waiting,out)) (([] : List (Nat × Nat)),[])
  out.reverse
