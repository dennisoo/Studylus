def restPrefix (route : List (Int × Bool)) (limit : Int) : Option Nat := 
  let (_,_,_,out) := route.zipIdx.foldl (fun (fuel,count,first,witness) ((cost,rest),i) =>
    let total := fuel+cost
    let stops := count+rest.toNat
    let nextFirst := if rest && count == 0 then i else first
    (total,stops,nextFirst,if total <= limit && stops == 1 && nextFirst > 0 && nextFirst < i
      then some (i+1) else witness)) (0,0,0,none)
  out
