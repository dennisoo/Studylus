def dueTickets (first second : List (Nat × Nat)) (turns : Nat) : List (Option Nat) := 
  let (_,_,results) := (List.range turns).foldl
    (fun (active,other,out) t =>
      let alive := active.dropWhile (fun (_,last) => last < t)
      (other,alive.drop 1,alive.head?.map Prod.fst :: out)) (first,second,[])
  results.reverse
