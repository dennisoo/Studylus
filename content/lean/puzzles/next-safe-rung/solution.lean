def rungProgress (thresholds increments : List Nat) : List Nat := 
  let (_,_,out) := increments.foldl (fun (height,pending,out) hop =>
    let want := height+hop
    match pending with
    | goal :: rest =>
      if want >= goal then (goal,rest,goal::out) else (want,pending,want::out)
    | [] => (want,[],want::out)) (0,thresholds,[])
  out.reverse
