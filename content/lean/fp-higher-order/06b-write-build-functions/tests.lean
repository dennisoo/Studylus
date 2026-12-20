#eval Studylus.check "adder 5 10" (adder 5 10) 15
#eval Studylus.check "adder 0 7" (adder 0 7) 7
#eval Studylus.check "adder 3 0" (adder 3 0) 3
#eval Studylus.check "[1, 2, 3].map (adder 10)" ([1, 2, 3].map (adder 10)) [11, 12, 13]
#eval Studylus.check "repeatFn 3 (fun x => x * 2) 1" (repeatFn 3 (fun x => x * 2) 1) 8
#eval Studylus.check "repeatFn 0 (fun x => x + 1) 9" (repeatFn 0 (fun x => x + 1) 9) 9
#eval Studylus.check "repeatFn 1 (fun x => x + 5) 0" (repeatFn 1 (fun x => x + 5) 0) 5
#eval Studylus.check "repeatFn 3 (fun x => x + 1) 10" (repeatFn 3 (fun x => x + 1) 10) 13
#eval Studylus.check "repeatFn 2 (fun x => 2 * x + 1) 0" (repeatFn 2 (fun x => 2 * x + 1) 0) 3
#eval Studylus.check "repeatFn 2 (adder 4) 1" (repeatFn 2 (adder 4) 1) 9
#eval Studylus.check "pipeline [] 5" (pipeline [] 5) 5
#eval Studylus.check "pipeline [adder 3] 4" (pipeline [adder 3] 4) 7
#eval Studylus.check "pipeline [adder 1, fun x => x * 2] 5" (pipeline [adder 1, fun x => x * 2] 5) 12
#eval Studylus.check "pipeline [fun x => x * 2, adder 1] 5" (pipeline [fun x => x * 2, adder 1] 5) 11
#eval Studylus.check "pipeline [adder 1, fun x => x * 10, fun x => x - 3] 2" (pipeline [adder 1, fun x => x * 10, fun x => x - 3] 2) 27
#eval Studylus.check "pipeline [repeatFn 2 (adder 5), fun x => x * 2] 1" (pipeline [repeatFn 2 (adder 5), fun x => x * 2] 1) 22
