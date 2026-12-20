def receiptTokens (tokens : List (Int × Nat)) (total : Int) : Option (Nat × Nat) := 
  let indexed := tokens.zipIdx
  indexed.findSome? fun ((first,color),i) =>
    (indexed.find? (fun ((value,shade),j) =>
      i < j && color == shade && first+value == total &&
        ((tokens.drop (i+1)).take (j-i-1)).any (fun p => p.2 == color))).map (fun (_,j) => (i,j))
