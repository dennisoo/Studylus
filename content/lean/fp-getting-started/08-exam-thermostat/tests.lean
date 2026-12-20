#eval Studylus.check "tempGap 20 15" (tempGap 20 15) 5
#eval Studylus.check "tempGap 15 20" (tempGap 15 20) (-5)
#eval Studylus.check "tempGap (-3) (-8)" (tempGap (-3) (-8)) 5
#eval Studylus.check "tempGap 7 7" (tempGap 7 7) 0
#eval Studylus.check "heaterLevel (-3)" (heaterLevel (-3)) 0
#eval Studylus.check "heaterLevel 0" (heaterLevel 0) 0
#eval Studylus.check "heaterLevel 1" (heaterLevel 1) 1
#eval Studylus.check "heaterLevel 4" (heaterLevel 4) 1
#eval Studylus.check "heaterLevel 5" (heaterLevel 5) 2
#eval Studylus.check "heaterLevel 9" (heaterLevel 9) 2
#eval Studylus.check "heaterLevel 10" (heaterLevel 10) 3
#eval Studylus.check "heaterLevel 50" (heaterLevel 50) 3
#eval Studylus.check "statusText 20 18" (statusText 20 18) "18 -> 20: low"
#eval Studylus.check "statusText 20 15" (statusText 20 15) "15 -> 20: medium"
#eval Studylus.check "statusText 20 (-3)" (statusText 20 (-3)) "-3 -> 20: high"
#eval Studylus.check "statusText 20 20" (statusText 20 20) "20 -> 20: off"
#eval Studylus.check "statusText 20 25" (statusText 20 25) "25 -> 20: off"
#eval Studylus.check "statusText (-5) (-8)" (statusText (-5) (-8)) "-8 -> -5: low"
#eval Studylus.check "statusText 20 10" (statusText 20 10) "10 -> 20: high"
