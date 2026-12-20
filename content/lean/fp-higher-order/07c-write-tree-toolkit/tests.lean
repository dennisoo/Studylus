def t0 : Tree Nat := .leaf
def t1 : Tree Nat := .node .leaf 7 .leaf
def t2 : Tree Nat := .node (.node (.node .leaf 1 .leaf) 2 (.node .leaf 3 .leaf)) 4 (.node .leaf 5 .leaf)
def t3 : Tree Nat := .node (.node (.node .leaf 9 .leaf) 8 .leaf) 6 .leaf
def t4 : Tree Nat := .node .leaf 1 (.node .leaf 2 (.node .leaf 3 .leaf))
def t5 : Tree Nat := .node (.node .leaf 1 .leaf) 20 (.node .leaf 2 .leaf)
def t6 : Tree Nat := .node (.node .leaf 10 .leaf) 3 .leaf
def t7 : Tree Nat := .node .leaf 0 .leaf

#eval Studylus.check "t2.fold 0 (fun l v r => l + v + r)" (t2.fold 0 (fun l v r => l + v + r)) 15
#eval Studylus.check "t2 folded to text" (t2.fold "." (fun l v r => "(" ++ l ++ toString v ++ r ++ ")")) "(((.1.)2(.3.))4(.5.))"
#eval Studylus.check "t0.size" (t0.size) 0
#eval Studylus.check "t1.size" (t1.size) 1
#eval Studylus.check "t2.size" (t2.size) 5
#eval Studylus.check "t3.size" (t3.size) 3
#eval Studylus.check "t0.sum" (t0.sum) 0
#eval Studylus.check "t1.sum" (t1.sum) 7
#eval Studylus.check "t2.sum" (t2.sum) 15
#eval Studylus.check "t4.sum" (t4.sum) 6
#eval Studylus.check "t0.depth" (t0.depth) 0
#eval Studylus.check "t1.depth" (t1.depth) 1
#eval Studylus.check "t2.depth" (t2.depth) 3
#eval Studylus.check "t4.depth" (t4.depth) 3
#eval Studylus.check "t5.depth" (t5.depth) 2
#eval Studylus.check "t0.toList" (t0.toList) ([] : List Nat)
#eval Studylus.check "t1.toList" (t1.toList) [7]
#eval Studylus.check "t2.toList" (t2.toList) [1, 2, 3, 4, 5]
#eval Studylus.check "t3.toList" (t3.toList) [9, 8, 6]
#eval Studylus.check "t4.toList" (t4.toList) [1, 2, 3]
#eval Studylus.check "Tree.map (· + 1) t1" (Tree.map (· + 1) t1) (Tree.node Tree.leaf 8 Tree.leaf)
#eval Studylus.check "Tree.map (· * 2) t0" (Tree.map (· * 2) t0) (Tree.leaf : Tree Nat)
#eval Studylus.check "Tree.map toString t1" (Tree.map toString t1) (Tree.node Tree.leaf "7" Tree.leaf)
#eval Studylus.check "(Tree.map (· * 10) t5).toList" ((Tree.map (· * 10) t5).toList) [10, 200, 20]
#eval Studylus.check "Tree.map (· + 1) t4" (Tree.map (· + 1) t4) (Tree.node Tree.leaf 2 (Tree.node Tree.leaf 3 (Tree.node Tree.leaf 4 Tree.leaf)))
#eval Studylus.check "Tree.mirror t0" (Tree.mirror t0) (Tree.leaf : Tree Nat)
#eval Studylus.check "Tree.mirror t1" (Tree.mirror t1) t1
#eval Studylus.check "Tree.mirror t3" (Tree.mirror t3) (Tree.node Tree.leaf 6 (Tree.node Tree.leaf 8 (Tree.node Tree.leaf 9 Tree.leaf)))
#eval Studylus.check "(Tree.mirror t2).toList" ((Tree.mirror t2).toList) [5, 4, 3, 2, 1]
#eval Studylus.check "Tree.mirror (Tree.mirror t2)" (Tree.mirror (Tree.mirror t2)) t2
#eval Studylus.check "Tree.any (· > 4) t2" (Tree.any (· > 4) t2) true
#eval Studylus.check "Tree.any (· > 5) t2" (Tree.any (· > 5) t2) false
#eval Studylus.check "Tree.any (· == 1) t2" (Tree.any (· == 1) t2) true
#eval Studylus.check "Tree.any (· == 3) t2" (Tree.any (· == 3) t2) true
#eval Studylus.check "Tree.any (fun _ => true) t0" (Tree.any (fun _ => true) t0) false
#eval Studylus.check "Tree.any (· == 7) t1" (Tree.any (· == 7) t1) true
#eval Studylus.check "t0.largest" (t0.largest) (none : Option Nat)
#eval Studylus.check "t1.largest" (t1.largest) (some 7)
#eval Studylus.check "t2.largest" (t2.largest) (some 5)
#eval Studylus.check "t3.largest" (t3.largest) (some 9)
#eval Studylus.check "t4.largest" (t4.largest) (some 3)
#eval Studylus.check "t5.largest" (t5.largest) (some 20)
#eval Studylus.check "t6.largest" (t6.largest) (some 10)
#eval Studylus.check "t7.largest" (t7.largest) (some 0)
