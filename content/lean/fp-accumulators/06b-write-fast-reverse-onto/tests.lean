#eval Studylus.check "reverseOnto [] ([] : List Nat)" (reverseOnto [] ([] : List Nat)) ([] : List Nat)
#eval Studylus.check "reverseOnto [5] ([] : List Nat)" (reverseOnto [5] ([] : List Nat)) [5]
#eval Studylus.check "reverseOnto [] [1]" (reverseOnto [] [1]) [1]
#eval Studylus.check "reverseOnto [] [1, 2, 3]" (reverseOnto [] [1, 2, 3]) [3, 2, 1]
#eval Studylus.check "reverseOnto [9, 8] [1, 2, 3]" (reverseOnto [9, 8] [1, 2, 3]) [3, 2, 1, 9, 8]
#eval Studylus.check "reverseOnto [\"z\"] [\"a\", \"b\"]" (reverseOnto ["z"] ["a", "b"]) ["b", "a", "z"]
#eval Studylus.check "reverseOnto [0] [1, 1, 2]" (reverseOnto [0] [1, 1, 2]) [2, 1, 1, 0]
#eval Studylus.check "(reverseOnto [0] (List.range 1000000)).length" ((reverseOnto [0] (List.range 1000000)).length) 1000001
#eval Studylus.check "(reverseOnto [] (List.range 300000)).head?" ((reverseOnto [] (List.range 300000)).head?) (some 299999)
#eval Studylus.check "fastReverse ([] : List Nat)" (fastReverse ([] : List Nat)) ([] : List Nat)
#eval Studylus.check "fastReverse [4]" (fastReverse [4]) [4]
#eval Studylus.check "fastReverse [1, 2, 3]" (fastReverse [1, 2, 3]) [3, 2, 1]
#eval Studylus.check "fastReverse [1, 2, 2, 3]" (fastReverse [1, 2, 2, 3]) [3, 2, 2, 1]
#eval Studylus.check "fastReverse [\"x\", \"y\"]" (fastReverse ["x", "y"]) ["y", "x"]
#eval Studylus.check "fastReverse (fastReverse [1, 2, 3])" (fastReverse (fastReverse [1, 2, 3])) [1, 2, 3]
#eval Studylus.check "(fastReverse (List.range 300000)).head?" ((fastReverse (List.range 300000)).head?) (some 299999)
#eval Studylus.check "(fastReverse (List.range 1000000)).length" ((fastReverse (List.range 1000000)).length) 1000000
#eval Studylus.check "countUp 0" (countUp 0) ([] : List Nat)
#eval Studylus.check "countUp 1" (countUp 1) [0]
#eval Studylus.check "countUp 4" (countUp 4) [0, 1, 2, 3]
#eval Studylus.check "countUp 7" (countUp 7) [0, 1, 2, 3, 4, 5, 6]
#eval Studylus.check "(countUp 1000000).length" ((countUp 1000000).length) 1000000
#eval Studylus.check "(countUp 300000).getLast?" ((countUp 300000).getLast?) (some 299999)
#eval Studylus.check "(countUp 300000).head?" ((countUp 300000).head?) (some 0)
