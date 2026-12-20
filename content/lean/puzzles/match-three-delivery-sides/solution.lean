def deliverySides (starts hubs ends : List (Nat × Nat × Nat)) (slack : Nat) : Option (Nat × Nat × Nat) := Id.run do
  let mut best : Option (Nat × Nat × Nat × Nat × Nat) := none
  for ((atStart,sRank,sCost),i) in starts.zipIdx do
    for ((atHub,hRank,hCost),j) in hubs.zipIdx do
      for ((atEnd,eRank,eCost),k) in ends.zipIdx do
        if atStart == atEnd && (atHub-atStart)+(atStart-atHub) <= slack then
          let floor := min sRank (min hRank eRank)
          let fee := sCost+hCost+eCost
          if best.all (fun (r,c,_,_,_) => floor > r || (floor == r && fee < c)) then
            best := some (floor,fee,i,j,k)
  return best.map (fun (_,_,i,j,k) => (i,j,k))
