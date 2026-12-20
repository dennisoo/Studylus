#eval Studylus.check "fibLike 2 1 0" (fibLike 2 1 0) 2
#eval Studylus.check "fibLike 2 1 1" (fibLike 2 1 1) 1
#eval Studylus.check "fibLike 2 1 5" (fibLike 2 1 5) 11
#eval Studylus.check "fibLike 5 5 3" (fibLike 5 5 3) 15
#eval Studylus.check "fibLike 7 0 4" (fibLike 7 0 4) 14
#eval Studylus.check "fibLike 1 2 10" (fibLike 1 2 10) 144
#eval Studylus.check "fib 0" (fib 0) 0
#eval Studylus.check "fib 1" (fib 1) 1
#eval Studylus.check "fib 2" (fib 2) 1
#eval Studylus.check "fib 10" (fib 10) 55
#eval Studylus.check "fib 50" (fib 50) 12586269025
#eval Studylus.check "fib 90" (fib 90) 2880067194370816120
#eval Studylus.check "fib 100" (fib 100) 354224848179261915075
#eval Studylus.check "fib 1000 % 1000000007" (fib 1000 % 1000000007) 517691607
#eval Studylus.check "fibList 0" (fibList 0) ([] : List Nat)
#eval Studylus.check "fibList 1" (fibList 1) [0]
#eval Studylus.check "fibList 2" (fibList 2) [0, 1]
#eval Studylus.check "fibList 6" (fibList 6) [0, 1, 1, 2, 3, 5]
#eval Studylus.check "fibList 10" (fibList 10) [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
#eval Studylus.check "(fibList 20000).length" ((fibList 20000).length) 20000
#eval Studylus.check "(fibList 5000).getLast?.map (· % 1000000007)" ((fibList 5000).getLast?.map (· % 1000000007)) (some 443112782)
#eval Studylus.check "(fibList 20000).head?" ((fibList 20000).head?) (some 0)
