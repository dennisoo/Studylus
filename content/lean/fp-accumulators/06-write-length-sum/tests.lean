#eval Studylus.check "myLength []" (myLength []) 0
#eval Studylus.check "myLength [7]" (myLength [7]) 1
#eval Studylus.check "myLength [4, 4, 4]" (myLength [4, 4, 4]) 3
#eval Studylus.check "myLength [10, 0, 5, 0]" (myLength [10, 0, 5, 0]) 4
#eval Studylus.check "myLength (List.range 1000000)" (myLength (List.range 1000000)) 1000000
#eval Studylus.check "mySum []" (mySum []) 0
#eval Studylus.check "mySum [7]" (mySum [7]) 7
#eval Studylus.check "mySum [4, 5, 6]" (mySum [4, 5, 6]) 15
#eval Studylus.check "mySum [0, 0]" (mySum [0, 0]) 0
#eval Studylus.check "mySum [10, 20, 30, 40]" (mySum [10, 20, 30, 40]) 100
#eval Studylus.check "mySum (List.range 1000000)" (mySum (List.range 1000000)) 499999500000
#eval Studylus.check "mySum (List.replicate 1000000 3)" (mySum (List.replicate 1000000 3)) 3000000
