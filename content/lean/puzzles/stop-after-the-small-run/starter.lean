def pauseAtEnd (left right : Nat) (events : List (Nat × Nat)) : Nat × Nat × Bool := 
  let (a,b,phase) := events.foldl (fun (a,b,phase) (code,n) =>
    if code == 4 then (a,b,0)
    else if phase == 3 then (a,b,phase)
    else if code == 0 && phase == 0 then
      if a == 0 && b == 0 then (a,b,3)
      else if b == 0 || (a != 0 && a <= b) then (a,b,1) else (a,b,2)
    else if code == 1 then
      (a-1,b-1, if (phase == 1 && a == 1) || (phase == 2 && b == 1) then 3 else phase)
    else if code == 2 && a == 0 then (n,b,if phase == 2 && n < b then 1 else phase)
    else if code == 3 && b == 0 then (a,n,if phase == 1 && n < a then 2 else phase)
    else (a,b,phase)) (left,right,(0 : Nat))
  (a,b,phase == 3)
