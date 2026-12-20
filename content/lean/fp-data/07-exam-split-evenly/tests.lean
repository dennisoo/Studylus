#eval Studylus.check "splitEvenly 12 3" (splitEvenly 12 3) (some 4)
#eval Studylus.check "splitEvenly 10 3" (splitEvenly 10 3) none
#eval Studylus.check "splitEvenly 5 0" (splitEvenly 5 0) none
#eval Studylus.check "splitEvenly 0 0" (splitEvenly 0 0) none
#eval Studylus.check "splitEvenly 0 5" (splitEvenly 0 5) (some 0)
#eval Studylus.check "splitEvenly 7 1" (splitEvenly 7 1) (some 7)
