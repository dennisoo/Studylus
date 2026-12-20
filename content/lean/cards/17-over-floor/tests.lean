#eval Studylus.check "overFloor 0 []" (overFloor 0 []) []
#eval Studylus.check "overFloor (-3) [-4, -2, 0]" (overFloor (-3) [-4, -2, 0]) ([-2, 0])
#eval Studylus.check "overFloor 0 [0]" (overFloor 0 [0]) []
#eval Studylus.check "overFloor 4 [2, -1, 0]" (overFloor 4 [2, -1, 0]) []
#eval Studylus.check "overFloor 2 [4, 2, 3, 4, 1]" (overFloor 2 [4, 2, 3, 4, 1]) ([4, 3, 4])
