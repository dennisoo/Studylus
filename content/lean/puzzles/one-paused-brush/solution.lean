def brushLog (events : List (Nat × Nat)) : List Nat := 
  let (_,_,removed) := events.foldl (fun (waiting,paused,out) (code,id) =>
    if code == 0 && !waiting.contains id then (waiting++[id],paused,out)
    else if code == 1 then (waiting,id::paused,out)
    else if code == 2 && paused.contains id then
      let earlier := waiting.takeWhile (· != id)
      let dismiss := waiting.contains id && earlier.any (fun n => !paused.contains n)
      (if dismiss then waiting.erase id else waiting,paused.filter (· != id),
        if dismiss then id::out else out)
    else (waiting,paused,out)) (([] : List Nat),([] : List Nat),[])
  removed.reverse
