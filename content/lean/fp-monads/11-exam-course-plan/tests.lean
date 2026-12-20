deriving instance BEq for Except

def cat : List Course := [
  Course.mk "intro" 5 [],
  Course.mk "algebra" 6 [],
  Course.mk "logic" 4 ["intro"],
  Course.mk "types" 6 ["logic", "algebra"],
  Course.mk "compilers" 8 ["types", "intro"] ]

#eval Studylus.check "findCourse cat \"logic\"" (findCourse cat "logic") (.ok (Course.mk "logic" 4 ["intro"]))
#eval Studylus.check "findCourse cat \"magic\"" (findCourse cat "magic") (.error "unknown course magic")
#eval Studylus.check "findCourse [Course.mk \"a\" 1 [], Course.mk \"a\" 2 []] \"a\"" (findCourse [Course.mk "a" 1 [], Course.mk "a" 2 []] "a") (.ok (Course.mk "a" 1 []))
#eval Studylus.check "noDuplicates [\"a\", \"b\", \"c\"]" (noDuplicates ["a", "b", "c"]) (.ok ())
#eval Studylus.check "noDuplicates []" (noDuplicates []) (.ok ())
#eval Studylus.check "noDuplicates [\"a\", \"b\", \"a\"]" (noDuplicates ["a", "b", "a"]) (.error "a appears twice")
#eval Studylus.check "noDuplicates [\"a\", \"b\", \"b\", \"a\"]" (noDuplicates ["a", "b", "b", "a"]) (.error "b appears twice")
#eval Studylus.check "checkOrder cat [\"intro\", \"logic\", \"algebra\", \"types\", \"compilers\"]" (checkOrder cat ["intro", "logic", "algebra", "types", "compilers"]) (.ok ())
#eval Studylus.check "checkOrder cat [\"logic\", \"intro\"]" (checkOrder cat ["logic", "intro"]) (.error "logic needs intro first")
#eval Studylus.check "checkOrder cat [\"intro\", \"types\"]" (checkOrder cat ["intro", "types"]) (.error "types needs logic first")
#eval Studylus.check "checkOrder cat [\"intro\", \"logic\", \"types\"]" (checkOrder cat ["intro", "logic", "types"]) (.error "types needs algebra first")
#eval Studylus.check "checkOrder cat [\"intro\", \"magic\", \"logic\", \"compilers\"]" (checkOrder cat ["intro", "magic", "logic", "compilers"]) (.error "unknown course magic")
#eval Studylus.check "checkOrder cat [\"logic\", \"magic\"]" (checkOrder cat ["logic", "magic"]) (.error "logic needs intro first")
#eval Studylus.check "checkOrder [Course.mk \"x\" 1 [\"ghost\"]] [\"x\"]" (checkOrder [Course.mk "x" 1 ["ghost"]] ["x"]) (.error "x needs ghost first")
#eval Studylus.check "totalCredits cat [\"intro\", \"logic\"] 9" (totalCredits cat ["intro", "logic"] 9) (.ok 9)
#eval Studylus.check "totalCredits cat [\"intro\", \"logic\"] 8" (totalCredits cat ["intro", "logic"] 8) (.error "9 credits is over the limit of 8")
#eval Studylus.check "totalCredits cat [\"intro\", \"intro\"] 10" (totalCredits cat ["intro", "intro"] 10) (.ok 10)
#eval Studylus.check "totalCredits cat [\"wizard\", \"magic\"] 100" (totalCredits cat ["wizard", "magic"] 100) (.error "unknown course wizard")
#eval Studylus.check "totalCredits cat [\"intro\", \"magic\"] 1" (totalCredits cat ["intro", "magic"] 1) (.error "unknown course magic")
#eval Studylus.check "validatePlan cat [\"intro\", \"logic\", \"algebra\", \"types\"] 30" (validatePlan cat ["intro", "logic", "algebra", "types"] 30) (.ok 21)
#eval Studylus.check "validatePlan cat [\"logic\", \"logic\"] 100" (validatePlan cat ["logic", "logic"] 100) (.error "logic appears twice")
#eval Studylus.check "validatePlan cat [\"logic\", \"intro\"] 1" (validatePlan cat ["logic", "intro"] 1) (.error "logic needs intro first")
#eval Studylus.check "validatePlan cat [\"intro\", \"logic\", \"algebra\", \"types\", \"compilers\"] 28" (validatePlan cat ["intro", "logic", "algebra", "types", "compilers"] 28) (.error "29 credits is over the limit of 28")
#eval Studylus.check "validatePlan cat [\"intro\", \"logic\", \"algebra\", \"types\", \"compilers\"] 29" (validatePlan cat ["intro", "logic", "algebra", "types", "compilers"] 29) (.ok 29)
#eval Studylus.check "validatePlan cat [\"magic\", \"magic\"] 5" (validatePlan cat ["magic", "magic"] 5) (.error "magic appears twice")
