#eval Studylus.check "optionalOffset none 4" (optionalOffset none 4) none
#eval Studylus.check "optionalOffset (some (-2)) 5" (optionalOffset (some (-2)) 5) (some 3)
#eval Studylus.check "optionalOffset none 0" (optionalOffset none 0) none
#eval Studylus.check "optionalOffset (some 1) (-3)" (optionalOffset (some 1) (-3)) (some (-2))
#eval Studylus.check "optionalOffset (some 0) 0" (optionalOffset (some 0) 0) (some 0)
#eval Studylus.check "optionalOffset (some (-3)) (-3)" (optionalOffset (some (-3)) (-3)) (some (-6))
