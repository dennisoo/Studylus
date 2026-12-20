#eval Studylus.check "safeLabel \"\"" (safeLabel "") none
#eval Studylus.check "safeLabel \"x\"" (safeLabel "x") (some "x")
#eval Studylus.check "safeLabel \" \"" (safeLabel " ") (some " ")
#eval Studylus.check "safeLabel \"  \"" (safeLabel "  ") (some "  ")
#eval Studylus.check "safeLabel \"猫\"" (safeLabel "猫") (some "猫")
#eval Studylus.check "safeLabel \"aab\"" (safeLabel "aab") (some "aab")
