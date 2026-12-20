def sample : Tree := Tree.node (Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 Tree.leaf) 5 (Tree.node Tree.leaf 8 Tree.leaf)
#eval Studylus.check "insert into leaf" (Tree.insert Tree.leaf 4) (Tree.node Tree.leaf 4 Tree.leaf)
#eval Studylus.check "insert smaller goes left" (Tree.insert (Tree.node Tree.leaf 4 Tree.leaf) 2) (Tree.node (Tree.node Tree.leaf 2 Tree.leaf) 4 Tree.leaf)
#eval Studylus.check "insert bigger goes right" (Tree.insert (Tree.node Tree.leaf 4 Tree.leaf) 9) (Tree.node Tree.leaf 4 (Tree.node Tree.leaf 9 Tree.leaf))
#eval Studylus.check "insert existing value keeps the tree" (Tree.insert (Tree.node Tree.leaf 4 Tree.leaf) 4) (Tree.node Tree.leaf 4 Tree.leaf)
#eval Studylus.check "insert goes down several levels" (Tree.insert sample 6) (Tree.node (Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 Tree.leaf) 5 (Tree.node (Tree.node Tree.leaf 6 Tree.leaf) 8 Tree.leaf))
#eval Studylus.check "insert existing value deep down" (Tree.insert sample 1) sample
#eval Studylus.check "contains in leaf" (Tree.contains Tree.leaf 3) false
#eval Studylus.check "contains the root" (Tree.contains sample 5) true
#eval Studylus.check "contains in the left part" (Tree.contains sample 1) true
#eval Studylus.check "contains in the right part" (Tree.contains sample 8) true
#eval Studylus.check "contains a missing small value" (Tree.contains sample 0) false
#eval Studylus.check "contains a missing value between" (Tree.contains sample 6) false
#eval Studylus.check "contains a missing big value" (Tree.contains sample 9) false
#eval Studylus.check "toList of leaf" (Tree.toList Tree.leaf) ([] : List Nat)
#eval Studylus.check "toList of one node" (Tree.toList (Tree.node Tree.leaf 3 Tree.leaf)) [3]
#eval Studylus.check "toList is in order" (Tree.toList sample) [1, 2, 5, 8]
#eval Studylus.check "insertAll with no numbers" (Tree.insertAll sample []) sample
#eval Studylus.check "insertAll [4] into leaf" (Tree.insertAll Tree.leaf [4]) (Tree.node Tree.leaf 4 Tree.leaf)
#eval Studylus.check "insertAll inserts the first number first" (Tree.insertAll Tree.leaf [2, 1, 3]) (Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 (Tree.node Tree.leaf 3 Tree.leaf))
#eval Studylus.check "insertAll into a non-empty tree" (Tree.insertAll sample [6, 9]) (Tree.node (Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 Tree.leaf) 5 (Tree.node (Tree.node Tree.leaf 6 Tree.leaf) 8 (Tree.node Tree.leaf 9 Tree.leaf)))
#eval Studylus.check "fromList []" (Tree.fromList []) Tree.leaf
#eval Studylus.check "fromList [5, 2, 8, 1]" (Tree.fromList [5, 2, 8, 1]) sample
#eval Studylus.check "fromList [3, 2, 1] leans to the left" (Tree.fromList [3, 2, 1]) (Tree.node (Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 Tree.leaf) 3 Tree.leaf)
#eval Studylus.check "fromList [1, 2, 3] leans to the right" (Tree.fromList [1, 2, 3]) (Tree.node Tree.leaf 1 (Tree.node Tree.leaf 2 (Tree.node Tree.leaf 3 Tree.leaf)))
#eval Studylus.check "contains after fromList" (Tree.contains (Tree.fromList [7, 3, 9]) 9) true
#eval Studylus.check "does not contain after fromList" (Tree.contains (Tree.fromList [7, 3, 9]) 4) false
#eval Studylus.check "sortedUnique []" (sortedUnique []) ([] : List Nat)
#eval Studylus.check "sortedUnique [5, 3, 8, 3, 1, 9, 5]" (sortedUnique [5, 3, 8, 3, 1, 9, 5]) [1, 3, 5, 8, 9]
#eval Studylus.check "sortedUnique [4, 4, 4]" (sortedUnique [4, 4, 4]) [4]
#eval Studylus.check "sortedUnique [3, 2, 1]" (sortedUnique [3, 2, 1]) [1, 2, 3]
