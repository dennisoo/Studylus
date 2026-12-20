def one : Tree := Tree.node Tree.leaf 1 Tree.leaf
def full : Tree := Tree.node (Tree.node Tree.leaf 1 (Tree.node Tree.leaf 5 Tree.leaf)) 2 (Tree.node Tree.leaf 3 Tree.leaf)
#eval Studylus.check "Tree.leaf.mirror" (Tree.leaf.mirror) Tree.leaf
#eval Studylus.check "(Tree.node Tree.leaf 1 Tree.leaf).mirror" ((Tree.node Tree.leaf 1 Tree.leaf).mirror) one
#eval Studylus.check "(Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 Tree.leaf).mirror" ((Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 Tree.leaf).mirror) (Tree.node Tree.leaf 2 (Tree.node Tree.leaf 1 Tree.leaf))
#eval Studylus.check "full.mirror" (full.mirror) (Tree.node (Tree.node Tree.leaf 3 Tree.leaf) 2 (Tree.node (Tree.node Tree.leaf 5 Tree.leaf) 1 Tree.leaf))
#eval Studylus.check "full.mirror.mirror" (full.mirror.mirror) full
