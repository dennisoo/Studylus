def stockReceipts (initial : Nat) (events : List (Bool × Nat)) : List Nat := 
  let (_,prints) := events.foldl (fun (stock,prints) (restock,n) =>
    if restock then (stock+n,(stock+n)::prints)
    else if n <= stock then (stock-n,stock::prints) else (stock,prints)) (initial,[])
  prints.reverse
