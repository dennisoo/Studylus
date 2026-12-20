def eyeTrack (width : Nat) (moves : List Nat) : List (Nat × Bool) := 
  let (_,rev) := moves.foldl (fun ((p,side),results) distance =>
    let next :=
      if width == 0 || distance == 0 then (p,side)
      else if side then
        let q := min width (p+distance)
        (q,q != width)
      else
        let q := p-distance
        (q,q == 0)
    (next,next::results)) ((0,true),[])
  rev.reverse
