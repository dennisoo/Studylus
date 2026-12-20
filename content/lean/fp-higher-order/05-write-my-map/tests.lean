#eval Studylus.check "myMap (fun x => x * 2) [1, 2, 3]" (myMap (fun x => x * 2) [1, 2, 3]) [2, 4, 6]
#eval Studylus.check "myMap (fun x => x + 1) []" (myMap (fun x => x + 1) ([] : List Nat)) ([] : List Nat)
#eval Studylus.check "myMap (fun x => x * x) [5]" (myMap (fun x => x * x) [5]) [25]
#eval Studylus.check "myMap (fun x => x % 2 == 0) [1, 2, 3]" (myMap (fun x => x % 2 == 0) [1, 2, 3]) [false, true, false]
#eval Studylus.check "myMap toString [7, 8]" (myMap toString [7, 8]) ["7", "8"]
#eval Studylus.check "myMap (fun x => x * 10) [3, 1, 2]" (myMap (fun x => x * 10) [3, 1, 2]) [30, 10, 20]
