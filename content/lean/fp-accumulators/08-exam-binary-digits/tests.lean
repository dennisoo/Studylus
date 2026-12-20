#eval Studylus.check "toDigits 2 0" (toDigits 2 0) [0]
#eval Studylus.check "toDigits 2 1" (toDigits 2 1) [1]
#eval Studylus.check "toDigits 2 2" (toDigits 2 2) [1, 0]
#eval Studylus.check "toDigits 2 10" (toDigits 2 10) [1, 0, 1, 0]
#eval Studylus.check "toDigits 10 1234" (toDigits 10 1234) [1, 2, 3, 4]
#eval Studylus.check "toDigits 10 0" (toDigits 10 0) [0]
#eval Studylus.check "toDigits 8 64" (toDigits 8 64) [1, 0, 0]
#eval Studylus.check "toDigits 16 255" (toDigits 16 255) [15, 15]
#eval Studylus.check "toDigits 3 5" (toDigits 3 5) [1, 2]
#eval Studylus.check "toDigits 60 3661" (toDigits 60 3661) [1, 1, 1]
#eval Studylus.check "toDigits 2 1023" (toDigits 2 1023) [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
#eval Studylus.check "toDigits 7 7" (toDigits 7 7) [1, 0]
#eval Studylus.check "toDigits 1000000 5" (toDigits 1000000 5) [5]
#eval Studylus.check "toDigits 10 100" (toDigits 10 100) [1, 0, 0]
#eval Studylus.check "(toDigits 2 (2 ^ 64)).length" ((toDigits 2 (2 ^ 64)).length) 65
#eval Studylus.check "(toDigits 10 (10 ^ 30)).length" ((toDigits 10 (10 ^ 30)).length) 31
#eval Studylus.check "(toDigits 3 (3 ^ 40 - 1)).all (· == 2)" ((toDigits 3 (3 ^ 40 - 1)).all (· == 2)) true
#eval Studylus.check "fromDigits 2 ([] : List Nat)" (fromDigits 2 ([] : List Nat)) 0
#eval Studylus.check "fromDigits 2 [0]" (fromDigits 2 [0]) 0
#eval Studylus.check "fromDigits 2 [1, 0, 1, 0]" (fromDigits 2 [1, 0, 1, 0]) 10
#eval Studylus.check "fromDigits 10 [1, 2, 3, 4]" (fromDigits 10 [1, 2, 3, 4]) 1234
#eval Studylus.check "fromDigits 10 [0, 0, 7]" (fromDigits 10 [0, 0, 7]) 7
#eval Studylus.check "fromDigits 16 [15, 15]" (fromDigits 16 [15, 15]) 255
#eval Studylus.check "fromDigits 3 [1, 2]" (fromDigits 3 [1, 2]) 5
#eval Studylus.check "fromDigits 60 [1, 1, 1]" (fromDigits 60 [1, 1, 1]) 3661
#eval Studylus.check "fromDigits 8 [1, 0, 0]" (fromDigits 8 [1, 0, 0]) 64
#eval Studylus.check "fromDigits 2 (List.replicate 150000 1) + 1 == 2 ^ 150000" (fromDigits 2 (List.replicate 150000 1) + 1 == 2 ^ 150000) true
#eval Studylus.check "(List.range 200).all (fun n => fromDigits 7 (toDigits 7 n) == n)" ((List.range 200).all (fun n => fromDigits 7 (toDigits 7 n) == n)) true
#eval Studylus.check "convert 2 10 [1, 0, 1, 0]" (convert 2 10 [1, 0, 1, 0]) [1, 0]
#eval Studylus.check "convert 10 2 [1, 0]" (convert 10 2 [1, 0]) [1, 0, 1, 0]
#eval Studylus.check "convert 16 10 [15, 15]" (convert 16 10 [15, 15]) [2, 5, 5]
#eval Studylus.check "convert 10 16 [2, 5, 5]" (convert 10 16 [2, 5, 5]) [15, 15]
#eval Studylus.check "convert 2 8 [1, 1, 1, 1, 1, 1]" (convert 2 8 [1, 1, 1, 1, 1, 1]) [7, 7]
#eval Studylus.check "convert 10 10 [0, 4, 2]" (convert 10 10 [0, 4, 2]) [4, 2]
#eval Studylus.check "convert 10 2 ([] : List Nat)" (convert 10 2 ([] : List Nat)) [0]
#eval Studylus.check "convert 10 2 [0]" (convert 10 2 [0]) [0]
#eval Studylus.check "isPalindromeIn 2 9" (isPalindromeIn 2 9) true
#eval Studylus.check "isPalindromeIn 2 10" (isPalindromeIn 2 10) false
#eval Studylus.check "isPalindromeIn 10 12321" (isPalindromeIn 10 12321) true
#eval Studylus.check "isPalindromeIn 10 12345" (isPalindromeIn 10 12345) false
#eval Studylus.check "isPalindromeIn 10 0" (isPalindromeIn 10 0) true
#eval Studylus.check "isPalindromeIn 2 1" (isPalindromeIn 2 1) true
#eval Studylus.check "isPalindromeIn 3 8" (isPalindromeIn 3 8) true
#eval Studylus.check "isPalindromeIn 16 255" (isPalindromeIn 16 255) true
#eval Studylus.check "isPalindromeIn 16 254" (isPalindromeIn 16 254) false
#eval Studylus.check "isPalindromeIn 10 10" (isPalindromeIn 10 10) false
#eval Studylus.check "(List.range 100).filter (isPalindromeIn 2)" ((List.range 100).filter (isPalindromeIn 2)) [0, 1, 3, 5, 7, 9, 15, 17, 21, 27, 31, 33, 45, 51, 63, 65, 73, 85, 93, 99]
#eval Studylus.check "(List.range 200).all (fun n => (toDigits 7 n).head? != some 0 || n == 0)" ((List.range 200).all (fun n => (toDigits 7 n).head? != some 0 || n == 0)) true
