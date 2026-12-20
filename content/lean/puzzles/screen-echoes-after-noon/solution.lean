def screenEcho (width : Nat) (events : List (Bool × Nat × Nat)) : List (List (Nat × Nat)) := 
  let initial := Array.replicate width 0
  let (_,_,out) := events.foldl (fun (screen,reference,out) (write,index,value) =>
    if write then
      (if index < width then screen.set! index value else screen,reference,out)
    else
      let changes := (screen.toList.zipIdx).filter (fun (v,c) => reference[c]? != some v)
      (screen,screen,changes.map (fun (v,i) => (i,v)) :: out)) (initial,initial,[])
  out.reverse
