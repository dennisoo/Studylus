def bigTree : Tree Nat :=
  .node (.node (.node .leaf 1 .leaf) 3 .leaf) 4 (.node .leaf 6 (.node .leaf 8 .leaf))

#eval Studylus.check "countIf (fun x => x > 2) (Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 3 (Tree.node Tree.leaf 5 Tree.leaf))" (countIf (fun x => x > 2) (Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 3 (Tree.node Tree.leaf 5 Tree.leaf))) 2
#eval Studylus.check "countIf (fun _ => true) (Tree.node Tree.leaf 7 Tree.leaf)" (countIf (fun _ => true) (Tree.node Tree.leaf 7 Tree.leaf)) 1
#eval Studylus.check "countIf (fun x => x > 2) bigTree" (countIf (fun x => x > 2) bigTree) 4
#eval Studylus.check "countIf (fun x => x % 2 == 0) bigTree" (countIf (fun x => x % 2 == 0) bigTree) 3
#eval Studylus.check "countIf (fun x => x > 100) bigTree" (countIf (fun x => x > 100) bigTree) 0
#eval Studylus.check "countIf (fun _ => true) bigTree" (countIf (fun _ => true) bigTree) 5
#eval Studylus.check "countIf (fun x => x == 7) (Tree.node Tree.leaf 7 Tree.leaf)" (countIf (fun x => x == 7) (Tree.node Tree.leaf 7 Tree.leaf)) 1
#eval Studylus.check "countIf (fun x => x < 2) Tree.leaf" (countIf (fun x => x < 2) Tree.leaf) 0
