#eval Studylus.check "totalTravel 6 []" (totalTravel 6 []) 6
#eval Studylus.check "totalTravel 2 [-4]" (totalTravel 2 [-4]) 6
#eval Studylus.check "totalTravel 0 [0]" (totalTravel 0 [0]) 0
#eval Studylus.check "totalTravel 1 [5, -5]" (totalTravel 1 [5, -5]) 11
#eval Studylus.check "totalTravel 3 [-2, 0, -2, 4]" (totalTravel 3 [-2, 0, -2, 4]) 11
#eval Studylus.check "totalTravel 0 (List.replicate 100000 (-1))" (totalTravel 0 (List.replicate 100000 (-1))) 100000
