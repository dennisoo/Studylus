def warmFinish (batches : List (Nat × Nat)) (slow fast credit : Nat) : List Nat := 
  let (_,_,_,out) := batches.foldl (fun (heatDone,glazeDone,boost,out) (heat,glaze) =>
    let speed := if boost then fast else slow
    let ready := heatDone + (heat+speed-1)/speed
    let starts := max ready glazeDone
    let immediate := starts == ready
    let endTime := starts + (if immediate then glaze-credit else glaze)
    (ready,endTime,immediate,endTime::out)) (0,0,false,[])
  out.reverse
