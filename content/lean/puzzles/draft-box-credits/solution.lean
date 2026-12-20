def drawerRun (limit : Nat) (events : List (Nat × Nat)) : List Nat × Nat := 
  let (balance,prints) := events.foldl (fun (balance,prints) (code,n) =>
    if code == 0 then (balance+n,prints) else
      if code == 1 then
        let pay := min limit (min n balance)
        (balance-pay,pay::prints)
      else if code == 2 then
        (min balance limit,(balance-limit)::prints)
      else (balance,prints)) (0,[])
  (prints.reverse,balance)
