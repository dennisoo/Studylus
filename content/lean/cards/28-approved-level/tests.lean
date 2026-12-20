deriving instance BEq for Except
#eval Studylus.check "approvedLevel (-1) 0" (approvedLevel (-1) 0) (.error "negative reading")
#eval Studylus.check "approvedLevel 0 2" (approvedLevel 0 2) (.ok 2)
#eval Studylus.check "approvedLevel 5 0" (approvedLevel 5 0) (.error "zero change")
#eval Studylus.check "approvedLevel (-3) 2" (approvedLevel (-3) 2) (.error "negative reading")
#eval Studylus.check "approvedLevel 1 (-4)" (approvedLevel 1 (-4)) (.ok (-3))
#eval Studylus.check "approvedLevel 3 3" (approvedLevel 3 3) (.ok 6)
#eval Studylus.check "approvedLevel (-3) 0" (approvedLevel (-3) 0) (.error "negative reading")
