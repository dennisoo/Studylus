#eval Studylus.check "offsetBy 0 (-5)" (offsetBy 0 (-5)) (-5)
#eval Studylus.check "offsetBy 3 0" (offsetBy 3 0) 3
#eval Studylus.check "offsetBy (-4) 1" (offsetBy (-4) 1) (-3)
#eval Studylus.check "offsetBy (-3) (-3)" (offsetBy (-3) (-3)) (-6)
#eval Studylus.check "([1, 1, -2].map (offsetBy 2))" ([1, 1, -2].map (offsetBy 2)) ([3, 3, 0])
#eval Studylus.check "[1, 1, -2].map (offsetBy 2)" ([1, 1, -2].map (offsetBy 2)) [3, 3, 0]
