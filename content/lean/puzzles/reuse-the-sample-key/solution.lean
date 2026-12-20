def sampleLog (events : List (Nat × Nat × Nat)) : List (Option Nat) := 
  let (_,_,answer) := events.foldl (fun (samples,waiting,out) (code,key,value) =>
    if code == 0 then ((key,value)::samples,waiting,out)
    else if code == 1 then (samples,waiting++[(key,value)],out)
    else if code == 2 then
      let entered := waiting.find? (fun p => p.1 == key)
      let sample := (samples.find? (fun p => p.1 == key)).map Prod.snd
      let result := entered.bind (fun p => if sample == some p.2 then some p.2 else none)
      (samples,waiting.eraseP (fun p => p.1 == key),result::out)
    else (samples,waiting,out)) (([] : List (Nat × Nat)),([] : List (Nat × Nat)),[])
  answer.reverse
