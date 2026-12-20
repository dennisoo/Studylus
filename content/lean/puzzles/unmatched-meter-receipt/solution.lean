def meterReceipts (events : List (Nat × Nat)) : List (Nat × Option Nat) := 
  let (_,_,out) := events.zipIdx.foldl (fun (closed,pending,out) ((code,station),i) =>
    if code == 2 then
      let matching := pending.filter (fun (s,_,_) => s == station)
      let flushed := matching.map (fun (_,_,j) => (j,(none : Option Nat)))
      (station::closed,pending.filter (fun (s,_,_) => s != station),out++flushed)
    else if code == 3 then (closed.filter (· != station),pending,out)
    else if code <= 1 && !closed.contains station then
      let compatible := fun (s,c,_) => s == station && c != code
      match pending.find? compatible with
      | some (_,_,j) => (closed,pending.eraseP compatible,out++[(j,some i)])
      | none => (closed,pending++[(station,code,i)],out)
    else (closed,pending,out)) (([] : List Nat),([] : List (Nat × Nat × Nat)),[])
  out
