#eval Studylus.check "repeatChime 3 \"ting\"" (repeatChime 3 "ting") (["ting", "ting", "ting"])
#eval Studylus.check "repeatChime 0 \"ting\"" (repeatChime 0 "ting") []
#eval Studylus.check "repeatChime 1 \"A\"" (repeatChime 1 "A") ["A"]
#eval Studylus.check "repeatChime 2 \"\"" (repeatChime 2 "") (["", ""])
#eval Studylus.check "repeatChime 1 \"\"" (repeatChime 1 "") [""]
#eval Studylus.check "repeatChime 2 \" a \"" (repeatChime 2 " a ") ([" a ", " a "])
