def windowWithoutPair (windows : List (Nat × Nat)) (must : List Nat) (forbidden : List (Nat × Nat)) : Option Nat := 
  windows.findIdx? fun (a,b) =>
    let covers := fun t => a <= t && t <= b
    a <= b && must.all covers && !forbidden.any (fun (x,y) => covers x && covers y)
