def borrowedEdges (board : List (List Nat)) : List (Option Nat) := 
  let (_,answer) := board.foldl (fun (right,answer) line =>
    if line.isEmpty then (right,none::answer)
    else (!right,(if right then line.getLast? else line.head?)::answer)) (true,[])
  answer.reverse
