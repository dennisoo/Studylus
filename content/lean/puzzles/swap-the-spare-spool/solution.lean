def spoolFinish (jobs : List (Nat × Nat)) (events : List Bool) : List Nat := 
  let listed := jobs.zipIdx.map (fun ((w,p),i) => (i,w,p))
  let (_,_,out) := events.foldl (fun (active,queue,out) jam =>
    let pick := queue.foldl (fun (best : Option (Nat × Nat × Nat)) (id,w,p) =>
      if best.all (fun (j,_,q) => p > q || (p == q && id < j)) then some (id,w,p) else best) none
    let (active,queue) := if active.isSome then (active,queue) else
      (pick,(pick.map (fun p => queue.erase p)).getD queue)
    match active with
    | none => (none,queue,out)
    | some (id,w,p) =>
      if jam then
        let candidate := queue.foldl (fun (best : Option (Nat × Nat × Nat)) (j,v,q) =>
          if v < w && best.all (fun (k,x,z) => v < x || (v == x && (q > z || (q == z && j < k))))
          then some (j,v,q) else best) none
        match candidate with
        | none => (active,queue,out)
        | some spare => (some spare,(id,w,p)::queue.erase spare,out)
      else if w == 1 then (none,queue,id::out)
      else (some (id,w-1,p),queue,out))
      (listed.head?,listed.drop 1,[])
  out.reverse
