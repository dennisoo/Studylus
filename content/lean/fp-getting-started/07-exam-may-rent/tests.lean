#eval Studylus.check "mayRent 30 true false" (mayRent 30 true false) true
#eval Studylus.check "mayRent 18 true false" (mayRent 18 true false) true
#eval Studylus.check "mayRent 17 true false" (mayRent 17 true false) false
#eval Studylus.check "mayRent 30 false false" (mayRent 30 false false) false
#eval Studylus.check "mayRent 30 true true" (mayRent 30 true true) false
#eval Studylus.check "mayRent 40 false true" (mayRent 40 false true) false
