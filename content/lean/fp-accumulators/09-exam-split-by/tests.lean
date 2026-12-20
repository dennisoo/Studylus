#eval Studylus.check "splitBy (fun x => x > 3) ([] : List Nat)" (splitBy (fun x => x > 3) ([] : List Nat)) (([] : List Nat), ([] : List Nat))
#eval Studylus.check "splitBy (fun x => x > 3) [4]" (splitBy (fun x => x > 3) [4]) ([4], [])
#eval Studylus.check "splitBy (fun x => x > 3) [5, 1, 4, 2, 6]" (splitBy (fun x => x > 3) [5, 1, 4, 2, 6]) ([5, 4, 6], [1, 2])
#eval Studylus.check "splitBy (fun x => x > 3) [2, 2, 1, 1, 2, 3, 3, 4]" (splitBy (fun x => x > 3) [2, 2, 1, 1, 2, 3, 3, 4]) ([4], [2, 2, 1, 1, 2, 3, 3])
#eval Studylus.check "splitBy (fun x => x % 2 == 0) ([] : List Nat)" (splitBy (fun x => x % 2 == 0) ([] : List Nat)) (([] : List Nat), ([] : List Nat))
#eval Studylus.check "splitBy (fun x => x % 2 == 0) [4]" (splitBy (fun x => x % 2 == 0) [4]) ([4], [])
#eval Studylus.check "splitBy (fun x => x % 2 == 0) [5, 1, 4, 2, 6]" (splitBy (fun x => x % 2 == 0) [5, 1, 4, 2, 6]) ([4, 2, 6], [5, 1])
#eval Studylus.check "splitBy (fun x => x % 2 == 0) [2, 2, 1, 1, 2, 3, 3, 4]" (splitBy (fun x => x % 2 == 0) [2, 2, 1, 1, 2, 3, 3, 4]) ([2, 2, 2, 4], [1, 1, 3, 3])
#eval Studylus.check "splitBy (fun _ => true) ([] : List Nat)" (splitBy (fun _ => true) ([] : List Nat)) (([] : List Nat), ([] : List Nat))
#eval Studylus.check "splitBy (fun _ => true) [4]" (splitBy (fun _ => true) [4]) ([4], [])
#eval Studylus.check "splitBy (fun _ => true) [5, 1, 4, 2, 6]" (splitBy (fun _ => true) [5, 1, 4, 2, 6]) ([5, 1, 4, 2, 6], [])
#eval Studylus.check "splitBy (fun _ => true) [2, 2, 1, 1, 2, 3, 3, 4]" (splitBy (fun _ => true) [2, 2, 1, 1, 2, 3, 3, 4]) ([2, 2, 1, 1, 2, 3, 3, 4], [])
#eval Studylus.check "splitBy (fun _ => false) ([] : List Nat)" (splitBy (fun _ => false) ([] : List Nat)) (([] : List Nat), ([] : List Nat))
#eval Studylus.check "splitBy (fun _ => false) [4]" (splitBy (fun _ => false) [4]) ([], [4])
#eval Studylus.check "splitBy (fun _ => false) [5, 1, 4, 2, 6]" (splitBy (fun _ => false) [5, 1, 4, 2, 6]) ([], [5, 1, 4, 2, 6])
#eval Studylus.check "splitBy (fun _ => false) [2, 2, 1, 1, 2, 3, 3, 4]" (splitBy (fun _ => false) [2, 2, 1, 1, 2, 3, 3, 4]) ([], [2, 2, 1, 1, 2, 3, 3, 4])
#eval Studylus.check "(splitBy (fun x => x % 3 == 0) (List.range 300000)).1.length" ((splitBy (fun x => x % 3 == 0) (List.range 300000)).1.length) 100000
#eval Studylus.check "(splitBy (fun x => x % 3 == 0) (List.range 300000)).1 == (List.range 100000).map (· * 3)" ((splitBy (fun x => x % 3 == 0) (List.range 300000)).1 == (List.range 100000).map (· * 3)) true
#eval Studylus.check "(splitBy (fun x => x % 3 == 0) (List.range 300000)).2.getLast?" ((splitBy (fun x => x % 3 == 0) (List.range 300000)).2.getLast?) (some 299999)
#eval Studylus.check "splitAround 3 ([] : List Nat)" (splitAround 3 ([] : List Nat)) { small := [], same := [], large := [] }
#eval Studylus.check "splitAround 3 [5, 3, 1, 3, 4]" (splitAround 3 [5, 3, 1, 3, 4]) { small := [1], same := [3, 3], large := [5, 4] }
#eval Studylus.check "splitAround 0 [0, 1, 2]" (splitAround 0 [0, 1, 2]) { small := [], same := [0], large := [1, 2] }
#eval Studylus.check "splitAround 10 [1, 2, 3]" (splitAround 10 [1, 2, 3]) { small := [1, 2, 3], same := [], large := [] }
#eval Studylus.check "splitAround 2 [2, 2, 2]" (splitAround 2 [2, 2, 2]) { small := [], same := [2, 2, 2], large := [] }
#eval Studylus.check "splitAround 5 [9, 1, 5, 9, 1, 5, 7, 3]" (splitAround 5 [9, 1, 5, 9, 1, 5, 7, 3]) { small := [1, 1, 3], same := [5, 5], large := [9, 9, 7] }
#eval Studylus.check "(splitAround 150000 (List.range 300000)).small.length" ((splitAround 150000 (List.range 300000)).small.length) 150000
#eval Studylus.check "(splitAround 150000 (List.range 300000)).large.head?" ((splitAround 150000 (List.range 300000)).large.head?) (some 150001)
#eval Studylus.check "(splitAround 150000 (List.range 300000)).small.getLast?" ((splitAround 150000 (List.range 300000)).small.getLast?) (some 149999)
#eval Studylus.check "splitAlternate ([] : List Nat)" (splitAlternate ([] : List Nat)) (([] : List Nat), ([] : List Nat))
#eval Studylus.check "splitAlternate [7]" (splitAlternate [7]) ([7], [])
#eval Studylus.check "splitAlternate [1, 2]" (splitAlternate [1, 2]) ([1], [2])
#eval Studylus.check "splitAlternate [1, 2, 3]" (splitAlternate [1, 2, 3]) ([1, 3], [2])
#eval Studylus.check "splitAlternate [1, 2, 3, 4, 5, 6]" (splitAlternate [1, 2, 3, 4, 5, 6]) ([1, 3, 5], [2, 4, 6])
#eval Studylus.check "splitAlternate [5, 5, 5, 5]" (splitAlternate [5, 5, 5, 5]) ([5, 5], [5, 5])
#eval Studylus.check "splitAlternate [\"a\", \"b\", \"c\", \"d\", \"e\"]" (splitAlternate ["a", "b", "c", "d", "e"]) (["a", "c", "e"], ["b", "d"])
#eval Studylus.check "(splitAlternate (List.range 300000)).1.getLast?" ((splitAlternate (List.range 300000)).1.getLast?) (some 299998)
#eval Studylus.check "(splitAlternate (List.range 300000)).2.getLast?" ((splitAlternate (List.range 300000)).2.getLast?) (some 299999)
#eval Studylus.check "(splitAlternate (List.range 300000)).2.length" ((splitAlternate (List.range 300000)).2.length) 150000
