def restoreReadings (readings : List (Option Int)) (weights : List Int) (total weighted bound : Int) : Option (Int × Int) := 
  let missing := (readings.zip weights).filterMap fun (item,w) =>
    if item.isNone then some w else none
  let known := readings.foldl (fun n item => n + item.getD 0) 0
  let weighed := (readings.zip weights).foldl (fun n (v,w) => n + v.getD 0*w) 0
  let need := total-known
  let moment := weighted-weighed
  match missing with
  | [a,b] =>
    let possible := (List.range (2*bound.toNat+1)).filterMap fun i =>
      let v := Int.ofNat i-bound
      let other := need-v
      if other >= -bound && other <= bound && a*v+b*other == moment
      then some ((v-other).natAbs,v,other) else none
    let ranked := possible.mergeSort (fun (d,v,_) (e,w,_) => d < e || (d == e && v <= w))
    ranked.head?.map (fun (_,v,w) => (v,w))
  | _ => none
