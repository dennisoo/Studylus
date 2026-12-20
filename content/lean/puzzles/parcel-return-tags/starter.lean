def parcelTags (events : List (Bool × Nat)) : List (Nat × Nat) := 
  let (_,_,out) := events.foldl (fun (waiting,next,out) (arrival,id) =>
    if arrival && !waiting.contains id then
      (id::waiting,next+1,(id,next)::out)
    else if !arrival then (waiting.erase id,next,out)
    else (waiting,next,out)) (([] : List Nat),0,[])
  out.reverse
