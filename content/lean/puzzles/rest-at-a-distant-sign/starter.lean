def restPrefix (route : List (Int × Bool)) (limit : Int) : Option Nat := 
  let (_,_,_,out,_) := route.zipIdx.foldl
    (fun (fuel,count,first,witness,halted) ((cost,rest),i) =>
      let total := fuel+cost
      let stops := count+rest.toNat
      let nextFirst := if rest && count == 0 then i else first
      let stopped := halted || total > limit
      (total,stops,nextFirst,if !stopped && stops == 1 && nextFirst > 0 && nextFirst < i
        then some (i+1) else witness,stopped)) (0,0,0,none,false)
  out
