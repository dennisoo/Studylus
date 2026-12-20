#eval Studylus.check "mixScore 1 2 3" (mixScore 1 2 3) 14
#eval Studylus.check "mixScore 0 (-2) 1" (mixScore 0 (-2) 1) (-1)
#eval Studylus.check "mixScore 3 2 (-3)" (mixScore 3 2 (-3)) (-2)
#eval Studylus.check "mixScore (-4) 0 0" (mixScore (-4) 0 0) (-4)
#eval Studylus.check "mixScore 0 0 1" (mixScore 0 0 1) 3
#eval Studylus.check "mixScore 0 0 0" (mixScore 0 0 0) 0
#eval Studylus.check "mixScore 2 2 2" (mixScore 2 2 2) 12
