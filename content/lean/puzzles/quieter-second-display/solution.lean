def weakDisplay (first second : Nat) (updates : List (Bool × Nat)) : List Nat := 
  let (_,_,out) := updates.foldl (fun (a,b,out) (right,n) =>
    let (x,y) := if right then (a,n) else (n,b)
    let small := min x y
    (x,y,if small == min a b then out else small::out)) (first,second,[])
  out.reverse
