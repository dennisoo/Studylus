def backdrop (board : List (List (Option Nat))) : Option (Nat × Nat × Nat × Nat) := 
  let h := board.length
  let w := board.headD [] |>.length
  let row := fun r c d => ((board[r]?.getD []).drop c).take (d-c+1)
  let good := fun (r,c,s,d) =>
    let top := row r c d
    let bot := row s c d
    let sum := fun (line : List (Option Nat)) => line.foldl (fun n v => n + v.getD 0) 0
    top.head? != top.getLast? && bot.head? != bot.getLast? && sum top == sum bot &&
      (List.range (s-r+1)).all (fun i => (row (r+i) c d).all Option.isSome)
  let area : Nat × Nat × Nat × Nat → Nat := fun (r,c,s,d) => (s-r+1)*(d-c+1)
  let bounds := (List.range h).flatMap fun r => (List.range w).flatMap fun c =>
    (List.range h).flatMap fun s => (List.range w).filterMap fun d =>
      if r < s && c < d then some (r,c,s,d) else none
  (bounds.filter good).foldl (fun best rect =>
    if area rect > (best.map area |>.getD 0) then some rect else best) none
