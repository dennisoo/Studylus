def lastUnder (records : List (Int × Int × Bool)) : Option Nat := 
  let tagged := records.zipIdx
  (tagged.reverse.find? (fun ((amount,limit,masked),_) =>
    !masked && decide (amount < limit))).map Prod.snd
