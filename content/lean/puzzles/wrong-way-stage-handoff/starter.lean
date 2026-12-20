def stageHandoff (left right : Nat) (rounds : List (Nat × Nat × Nat)) : List (Nat × Nat) := 
  let (_,out) := rounds.zipIdx.foldl (fun ((a,b),out) ((l,r,w),i) =>
    let next := if i%2 == 0 then
        let sent := if a+l >= w && b+r > 0 then w else 0
        (a+l-sent,b+sent+r)
      else
        let sent := if b+r >= w && a+l > 0 then w else 0
        (a+sent+l,b+r-sent)
    (next,next::out)) ((left,right),[])
  out.reverse
