#eval Studylus.check "stampRows \"@ \" []" (stampRows "@ " []) []
#eval Studylus.check "stampRows \"# \" [\"red\"]" (stampRows "# " ["red"]) ["# red"]
#eval Studylus.check "stampRows \"\" [\"x\", \"\"]" (stampRows "" ["x", ""]) (["x", ""])
#eval Studylus.check "stampRows \"ab\" [\"\"]" (stampRows "ab" [""]) ["ab"]
#eval Studylus.check "stampRows \"=\" [\"b\", \"b\", \"a\"]" (stampRows "=" ["b", "b", "a"]) (["=b", "=b", "=a"])
