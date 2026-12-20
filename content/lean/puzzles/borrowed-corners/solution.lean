def borrowedEdges (board : List (List Nat)) : List (Option Nat) := 
  board.zipIdx.map fun (line,i) => if i % 2 == 0 then line.getLast? else line.head?
