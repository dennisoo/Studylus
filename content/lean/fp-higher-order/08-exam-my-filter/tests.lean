#eval Studylus.check "myFilter (fun x => x % 2 == 0) [1, 2, 3, 4]" (myFilter (fun x => x % 2 == 0) [1, 2, 3, 4]) [2, 4]
#eval Studylus.check "myFilter (fun x => x > 10) []" (myFilter (fun x => x > 10) ([] : List Nat)) ([] : List Nat)
#eval Studylus.check "myFilter (fun x => x > 10) [1, 2, 3]" (myFilter (fun x => x > 10) [1, 2, 3]) ([] : List Nat)
#eval Studylus.check "myFilter (fun x => x < 10) [1, 2, 3]" (myFilter (fun x => x < 10) [1, 2, 3]) [1, 2, 3]
#eval Studylus.check "myFilter (fun x => x > 5) [9, 1, 7, 3]" (myFilter (fun x => x > 5) [9, 1, 7, 3]) [9, 7]
#eval Studylus.check "myFilter (fun b => b) [true, false, true]" (myFilter (fun b => b) [true, false, true]) [true, true]
