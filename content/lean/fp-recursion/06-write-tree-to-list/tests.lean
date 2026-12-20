#eval Studylus.check "Tree.leaf.toList" (Tree.leaf.toList) ([] : List Nat)
#eval Studylus.check "(Tree.node Tree.leaf 5 Tree.leaf).toList" ((Tree.node Tree.leaf 5 Tree.leaf).toList) [5]
#eval Studylus.check "(Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 (Tree.node Tree.leaf 3 Tree.leaf)).toList" ((Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 (Tree.node Tree.leaf 3 Tree.leaf)).toList) [1, 2, 3]
#eval Studylus.check "(Tree.node (Tree.node Tree.leaf 9 (Tree.node Tree.leaf 4 Tree.leaf)) 7 Tree.leaf).toList" ((Tree.node (Tree.node Tree.leaf 9 (Tree.node Tree.leaf 4 Tree.leaf)) 7 Tree.leaf).toList) [9, 4, 7]
