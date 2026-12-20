def t0 : Tree Nat := .leaf
def t1 : Tree Nat := .node .leaf 7 .leaf
def t2 : Tree Nat := .node (.node (.node .leaf 1 .leaf) 2 (.node .leaf 3 .leaf)) 4 (.node .leaf 5 .leaf)
def t3 : Tree Nat := .node (.node (.node .leaf 9 .leaf) 8 .leaf) 6 .leaf
def t4 : Tree Nat := .node .leaf 1 (.node .leaf 2 (.node .leaf 3 .leaf))
def t5 : Tree Nat := .node (.node .leaf 3 .leaf) 3 (.node .leaf 3 .leaf)
def ts : Tree String := .node (.node .leaf "a" .leaf) "b" (.node .leaf "c" .leaf)
#eval Studylus.check "t0.onto [9]" (t0.onto [9]) [9]
#eval Studylus.check "t0.onto []" (t0.onto []) ([] : List Nat)
#eval Studylus.check "t1.onto []" (t1.onto []) [7]
#eval Studylus.check "t1.onto [9]" (t1.onto [9]) [7, 9]
#eval Studylus.check "t2.onto [9]" (t2.onto [9]) [1, 2, 3, 4, 5, 9]
#eval Studylus.check "t3.onto [0, 0]" (t3.onto [0, 0]) [9, 8, 6, 0, 0]
#eval Studylus.check "t4.onto [5]" (t4.onto [5]) [1, 2, 3, 5]
#eval Studylus.check "t5.onto [1]" (t5.onto [1]) [3, 3, 3, 1]
#eval Studylus.check "ts.onto [\"z\"]" (ts.onto ["z"]) ["a", "b", "c", "z"]
#eval Studylus.check "t0.toList" (t0.toList) ([] : List Nat)
#eval Studylus.check "t1.toList" (t1.toList) [7]
#eval Studylus.check "t2.toList" (t2.toList) [1, 2, 3, 4, 5]
#eval Studylus.check "t3.toList" (t3.toList) [9, 8, 6]
#eval Studylus.check "t4.toList" (t4.toList) [1, 2, 3]
#eval Studylus.check "ts.toList" (ts.toList) ["a", "b", "c"]
#eval Studylus.check "t0.revOnto [9]" (t0.revOnto [9]) [9]
#eval Studylus.check "t1.revOnto [9]" (t1.revOnto [9]) [7, 9]
#eval Studylus.check "t2.revOnto [0]" (t2.revOnto [0]) [5, 4, 3, 2, 1, 0]
#eval Studylus.check "t3.revOnto [0]" (t3.revOnto [0]) [6, 8, 9, 0]
#eval Studylus.check "t4.revOnto [0]" (t4.revOnto [0]) [3, 2, 1, 0]
#eval Studylus.check "t0.toListDesc" (t0.toListDesc) ([] : List Nat)
#eval Studylus.check "t2.toListDesc" (t2.toListDesc) [5, 4, 3, 2, 1]
#eval Studylus.check "t3.toListDesc" (t3.toListDesc) [6, 8, 9]
#eval Studylus.check "ts.toListDesc" (ts.toListDesc) ["c", "b", "a"]
