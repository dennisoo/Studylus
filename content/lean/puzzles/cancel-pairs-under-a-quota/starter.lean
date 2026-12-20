def bestCancellation (cards : List (Nat × Int)) (quota : Nat) : Int := Id.run do
  let data := cards.toArray
  let n := data.size
  let mut clear := Array.replicate (n + 1) (Array.replicate (n + 1) false)
  for i in [:n + 1] do clear := clear.modify i (fun row => row.set! i true)
  for length in [1:n + 1] do
    for start in [:n - length + 1] do
      let finish := start + length
      for other in [start + 1:min finish (start + 2)] do
        if data[start]!.1 == data[other]!.1 && clear[start + 1]![other]! &&
            clear[other + 1]![finish]! then
          clear := clear.modify start (fun row => row.set! finish true)
          break
  let mut best := Array.replicate (n + 1) (Array.replicate (quota + 1) (0 : Int))
  for finish in [1:n + 1] do
    for credit in [:quota + 1] do
      let mut score := best[finish - 1]![credit]! + data[finish - 1]!.2
      for start in [:finish] do
        let needed := (finish - start) / 2
        if needed ≤ credit && clear[start]![finish]! then
          score := max score best[start]![credit - needed]!
      best := best.modify finish (fun row => row.set! credit score)
  return best[n]![quota]!
