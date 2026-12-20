def boxSeal (capacity : Nat) (events : List (Nat × Nat)) : Nat × Bool := 
  events.foldl (fun (amount,sealed) (code,n) =>
    if code == 2 then (amount,false)
    else if sealed then (amount,true)
    else if code == 0 && n > 0 && amount+n <= capacity then
      (amount+n,amount+n == capacity)
    else if code == 1 then (amount-n,false)
    else (amount,false)) (0,false)
