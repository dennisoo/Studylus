def dryStamps (events : List (Bool × Nat × Nat)) : List Nat := 
  let (_,out) := events.foldl (fun (stored,out) (add,id,n) =>
    let current := (stored.find? (fun p => p.1 == id)).map Prod.snd |>.getD 0
    let rest := stored.eraseP (fun p => p.1 == id)
    if add then ((id,current+n)::rest,out) else (rest,min current n::out))
    (([] : List (Nat × Nat)),[])
  out.reverse
