def brokenRails (board : List (List (Option Bool))) : List Nat := 
  let width := board.foldl (fun w line => max w line.length) 0
  (List.range width).filter fun c =>
    let column := board.filterMap fun line => (line[c]?).join
    ((column.zip (column.drop 1)).countP fun (a,b) => a != b) == 1
