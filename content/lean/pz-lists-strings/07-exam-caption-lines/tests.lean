#eval Studylus.check "captionLines 3 []" (captionLines 3 []) []
#eval Studylus.check "captionLines 1 [\"\", \"\"]" (captionLines 1 ["", ""]) []
#eval Studylus.check "captionLines 3 [\"a\", \"b\"]" (captionLines 3 ["a", "b"]) ["a b"]
#eval Studylus.check "captionLines 5 [\"a\", \"b\", \"c\", \"d\", \"e\"]" (captionLines 5 ["a", "b", "c", "d", "e"]) (["a b c", "d e"])
#eval Studylus.check "captionLines 2 [\"a\", \"LONG\", \"z\"]" (captionLines 2 ["a", "LONG", "z"]) (["a", "LONG", "z"])
#eval Studylus.check "captionLines 0 [\"\", \"x\", \"x\"]" (captionLines 0 ["", "x", "x"]) (["x", "x"])
#eval Studylus.check "captionLines 3 [\"猫\", \"\", \"é\"]" (captionLines 3 ["猫", "", "é"]) ["猫 é"]
#eval Studylus.check "captionLines 5 [\" x\", \"y \", \"q\"]" (captionLines 5 [" x", "y ", "q"]) ([" x y ", "q"])
#eval Studylus.check "captionLines 5 [\"solo\"]" (captionLines 5 ["solo"]) ["solo"]
