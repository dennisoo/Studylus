def quoteRelease (arrivals : List (Nat × Nat)) : List (Nat × Nat) := 
  let better := fun (i,p,_r) (j,q,_s) =>
    (p : Nat) > q || (p == q && (i : Nat) < j)
  let rec tick (fuel time : Nat) (future : List (Nat × Nat))
      (ready : List (Nat × Nat × Nat)) (active : Option (Nat × Nat × Nat))
      (spent : Bool) : List (Nat × Nat) :=
    match fuel with
    | 0 => []
    | n+1 =>
      let incoming := future.head?.map (fun (p,w) => (time,p,w))
      let (now,queue,nextSpent) := match incoming,active with
        | some arrival, some running =>
          if !spent && arrival.2.1 > running.2.1 then (some arrival,running::ready,true)
          else (active,arrival::ready,spent)
        | some arrival, none => (none,arrival::ready,spent)
        | none, _ => (active,ready,spent)
      let (chosen,waiting) := match now with
        | some job => (some job,queue)
        | none =>
          let preferred := queue.foldl (fun (top : Option (Nat × Nat × Nat)) option =>
            if top.all (better option) then some option else top) none
          (preferred,preferred.map (fun p => queue.erase p) |>.getD queue)
      match chosen with
      | none => []
      | some (id,p,w) =>
        if w == 1 then (id,time+1) :: tick n (time+1) (future.drop 1) waiting none nextSpent
        else tick n (time+1) (future.drop 1) waiting (some (id,p,w-1)) nextSpent
  let fuel := arrivals.foldl (fun n (_,work) => n+work) 0
  tick fuel 0 arrivals [] none false
