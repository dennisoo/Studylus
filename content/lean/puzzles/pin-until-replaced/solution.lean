def notePins (events : List (Nat × Nat)) : List (Option Nat) := 
  let (_,_,prints) := events.foldl (fun (active,pins,prints) (code,n) =>
    let others := pins.filter (fun (ch,_) => ch != active)
    if code == 0 then (n,pins,prints)
    else if code == 1 then (active,(active,n)::others,prints)
    else if code == 2 then (active,others,prints)
    else if code == 3 then (active,pins,(pins.find? fun p => p.1 == active).map Prod.snd :: prints)
    else (active,pins,prints)) (0, ([] : List (Nat × Nat)), [])
  prints.reverse
