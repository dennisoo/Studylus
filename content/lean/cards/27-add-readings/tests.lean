#eval Studylus.check "addReadings none none" (addReadings none none) none
#eval Studylus.check "addReadings (some (-4)) (some 6)" (addReadings (some (-4)) (some 6)) (some 2)
#eval Studylus.check "addReadings (some 7) none" (addReadings (some 7) none) none
#eval Studylus.check "addReadings none (some 7)" (addReadings none (some 7)) none
#eval Studylus.check "addReadings (some 0) (some 0)" (addReadings (some 0) (some 0)) (some 0)
#eval Studylus.check "addReadings (some (-2)) (some (-2))" (addReadings (some (-2)) (some (-2))) (some (-4))
#eval Studylus.check "addReadings none (some 6)" (addReadings none (some 6)) none
