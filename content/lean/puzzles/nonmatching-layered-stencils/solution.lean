def layeredStencils (bed : List (List Bool)) (first second : List (List Nat)) : Option Nat := 
  let h := bed.length
  let w := (bed.headD []).length
  let rotate := fun (panel : List (List Nat)) =>
    (List.range (panel.headD []).length).map fun c =>
      panel.reverse.map (fun line => line[c]?.getD 0)
  let r1 := rotate second
  let r2 := rotate r1
  let r3 := rotate r2
  let places := fun (panel : List (List Nat)) =>
    let ph := panel.length
    let pw := (panel.headD []).length
    let paint := panel.zipIdx.flatMap fun (line,r) =>
      line.zipIdx.filterMap (fun (v,c) => if v != 0 then some (r,c,v) else none)
    (List.range h).flatMap fun y =>
      (List.range w).filterMap fun z =>
        if y+ph <= h && z+pw <= w &&
            paint.all (fun (r,c,_) => (bed[y+r]?.bind (fun row => row[z+c]?)) == some false)
        then some (paint.map (fun (r,c,v) => (y+r,z+c,v))) else none
  let a := places first
  let b := [second,r1,r2,r3].flatMap places
  let results := a.flatMap fun one =>
    b.filterMap fun other =>
      let shared := one.filterMap fun (r,c,v) =>
        (other.find? (fun (y,z,_) => y == r && z == c)).map (fun (_,_,q) => (v,q))
      if shared.all (fun (p,q) => p != q) then some shared.length else none
  results.max?
