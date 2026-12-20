def pasteTools (first second : Nat) (events : List (Nat × Nat × Nat)) : List Bool := 
  let (_,_,_,out) := events.foldl (fun (a,b,used,results) (code,x,y) =>
    if code == 0 then (x,y,false,results)
    else if code == 3 then (a+x,b+y,used,results)
    else if code == 1 then
      if a > 0 then (a-1,b,used,true::results)
      else if b > 0 && !used then (a,b-1,true,true::results)
      else (a,b,used,false::results)
    else if code == 2 then
      (a,b-1,used,(b > 0)::results)
    else (a,b,used,results)) (first,second,false,[])
  out.reverse
