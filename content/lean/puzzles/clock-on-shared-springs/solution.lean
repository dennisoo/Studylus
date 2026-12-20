def springClock (credits : Nat) (events : List (Nat × Nat × Nat)) : List (List Nat) := 
  let (_,_,_,out) := events.foldl (fun (balance,head,timers,out) (op,id,n) =>
    if op == 0 then (balance,head,timers.set id (some n),out)
    else if op == 1 then (balance+n,head,timers,out)
    else if op == 2 then
      let decremented := timers.map (fun t => t.map (·-1))
      let order := (List.range 3).map (fun d => (head+d)%3)
      let ready := order.filter (fun i => (decremented[i]?).join == some 0)
      let released := ready.take balance
      let left := released.foldl (fun (v : List (Option Nat)) j => v.set j none) decremented
      (balance-released.length,if released.isEmpty then head else (head+1)%3,left,released::out)
    else (balance,head,timers,out)) (credits,0,([none,none,none] : List (Option Nat)),[])
  out.reverse
