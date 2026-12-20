def p : Formula := .var "p"
def q : Formula := .var "q"
def r : Formula := .var "r"
-- p or not p
def excluded : Formula := .disj p (.neg p)
-- (p and q) implies p
def weaken : Formula := .imp (.conj p q) p
-- p implies q
def pq : Formula := .imp p q
-- (not q) implies (not p)
def contra : Formula := .imp (.neg q) (.neg p)
-- ((p implies q) implies p) implies p
def pierce : Formula := .imp (.imp (.imp p q) p) p
def mixed : Formula := .conj (.disj r p) (.neg (.imp q (.disj p r)))

#eval Studylus.check "Formula.eval [(\"p\", true)] p" (Formula.eval [("p", true)] p) true
#eval Studylus.check "Formula.eval [(\"p\", false)] p" (Formula.eval [("p", false)] p) false
#eval Studylus.check "Formula.eval [] p" (Formula.eval [] p) false
#eval Studylus.check "Formula.eval [(\"p\", true), (\"p\", false)] p" (Formula.eval [("p", true), ("p", false)] p) true
#eval Studylus.check "Formula.eval [(\"q\", true), (\"p\", false)] p" (Formula.eval [("q", true), ("p", false)] p) false
#eval Studylus.check "Formula.eval [(\"p\", false)] (Formula.neg p)" (Formula.eval [("p", false)] (Formula.neg p)) true
#eval Studylus.check "Formula.eval [] (Formula.neg p)" (Formula.eval [] (Formula.neg p)) true
#eval Studylus.check "Formula.eval [(\"p\", true), (\"q\", false)] (Formula.conj p q)" (Formula.eval [("p", true), ("q", false)] (Formula.conj p q)) false
#eval Studylus.check "Formula.eval [(\"p\", true), (\"q\", true)] (Formula.conj p q)" (Formula.eval [("p", true), ("q", true)] (Formula.conj p q)) true
#eval Studylus.check "Formula.eval [(\"p\", true), (\"q\", false)] (Formula.disj p q)" (Formula.eval [("p", true), ("q", false)] (Formula.disj p q)) true
#eval Studylus.check "Formula.eval [(\"p\", false), (\"q\", false)] (Formula.disj p q)" (Formula.eval [("p", false), ("q", false)] (Formula.disj p q)) false
#eval Studylus.check "Formula.eval [(\"p\", true), (\"q\", false)] pq" (Formula.eval [("p", true), ("q", false)] pq) false
#eval Studylus.check "Formula.eval [(\"p\", false), (\"q\", false)] pq" (Formula.eval [("p", false), ("q", false)] pq) true
#eval Studylus.check "Formula.eval [(\"p\", false), (\"q\", true)] pq" (Formula.eval [("p", false), ("q", true)] pq) true
#eval Studylus.check "Formula.eval [(\"p\", true), (\"q\", true)] pq" (Formula.eval [("p", true), ("q", true)] pq) true
#eval Studylus.check "Formula.eval [(\"q\", true), (\"r\", true)] mixed" (Formula.eval [("q", true), ("r", true)] mixed) false
#eval Studylus.check "Formula.eval [(\"r\", true), (\"q\", true)] mixed" (Formula.eval [("r", true), ("q", true)] mixed) false
#eval Studylus.check "Formula.eval [(\"r\", true), (\"q\", false)] mixed" (Formula.eval [("r", true), ("q", false)] mixed) false
#eval Studylus.check "Formula.eval [(\"p\", true), (\"q\", true), (\"r\", false)] mixed" (Formula.eval [("p", true), ("q", true), ("r", false)] mixed) false
#eval Studylus.check "p.vars" (p.vars) ["p"]
#eval Studylus.check "pq.vars" (pq.vars) ["p", "q"]
#eval Studylus.check "(Formula.imp q p).vars" ((Formula.imp q p).vars) ["q", "p"]
#eval Studylus.check "excluded.vars" (excluded.vars) ["p"]
#eval Studylus.check "pierce.vars" (pierce.vars) ["p", "q"]
#eval Studylus.check "mixed.vars" (mixed.vars) ["r", "p", "q"]
#eval Studylus.check "(Formula.conj (Formula.neg r) (Formula.disj q (Formula.conj r p))).vars" ((Formula.conj (Formula.neg r) (Formula.disj q (Formula.conj r p))).vars) ["r", "q", "p"]
#eval Studylus.check "assignments []" (assignments []) ([[]] : List Assignment)
#eval Studylus.check "assignments [\"p\"]" (assignments ["p"]) ([[("p", true)], [("p", false)]] : List Assignment)
#eval Studylus.check "assignments [\"p\", \"q\"]" (assignments ["p", "q"]) ([[("p", true), ("q", true)], [("p", true), ("q", false)], [("p", false), ("q", true)], [("p", false), ("q", false)]] : List Assignment)
#eval Studylus.check "(assignments [\"a\", \"b\", \"c\"]).length" ((assignments ["a", "b", "c"]).length) 8
#eval Studylus.check "(assignments [\"a\", \"b\", \"c\"]).head?" ((assignments ["a", "b", "c"]).head?) (some [("a", true), ("b", true), ("c", true)])
#eval Studylus.check "(assignments [\"a\", \"b\", \"c\"]).getLast?" ((assignments ["a", "b", "c"]).getLast?) (some [("a", false), ("b", false), ("c", false)])
#eval Studylus.check "(assignments [\"a\", \"b\", \"c\"])[1]?" ((assignments ["a", "b", "c"])[1]?) (some [("a", true), ("b", true), ("c", false)])
#eval Studylus.check "(assignments [\"a\", \"b\", \"c\"])[4]?" ((assignments ["a", "b", "c"])[4]?) (some [("a", false), ("b", true), ("c", true)])
#eval Studylus.check "excluded.isTautology" (excluded.isTautology) true
#eval Studylus.check "weaken.isTautology" (weaken.isTautology) true
#eval Studylus.check "p.isTautology" (p.isTautology) false
#eval Studylus.check "pq.isTautology" (pq.isTautology) false
#eval Studylus.check "contra.isTautology" (contra.isTautology) false
#eval Studylus.check "pierce.isTautology" (pierce.isTautology) true
#eval Studylus.check "(Formula.imp pq contra).isTautology" ((Formula.imp pq contra).isTautology) true
#eval Studylus.check "(Formula.conj p (Formula.neg p)).isTautology" ((Formula.conj p (Formula.neg p)).isTautology) false
#eval Studylus.check "mixed.isTautology" (mixed.isTautology) false
#eval Studylus.check "Formula.equivalent pq contra" (Formula.equivalent pq contra) true
#eval Studylus.check "Formula.equivalent pq (Formula.imp q p)" (Formula.equivalent pq (Formula.imp q p)) false
#eval Studylus.check "Formula.equivalent p p" (Formula.equivalent p p) true
#eval Studylus.check "Formula.equivalent p q" (Formula.equivalent p q) false
#eval Studylus.check "Formula.equivalent p (Formula.disj p q)" (Formula.equivalent p (Formula.disj p q)) false
#eval Studylus.check "Formula.equivalent (Formula.disj p q) (Formula.disj q p)" (Formula.equivalent (Formula.disj p q) (Formula.disj q p)) true
#eval Studylus.check "Formula.equivalent (Formula.imp p q) (Formula.disj (Formula.neg p) q)" (Formula.equivalent (Formula.imp p q) (Formula.disj (Formula.neg p) q)) true
#eval Studylus.check "Formula.equivalent (Formula.neg (Formula.conj p q)) (Formula.disj (Formula.neg p) (Formula.neg q))" (Formula.equivalent (Formula.neg (Formula.conj p q)) (Formula.disj (Formula.neg p) (Formula.neg q))) true
#eval Studylus.check "Formula.equivalent excluded (Formula.imp q q)" (Formula.equivalent excluded (Formula.imp q q)) true
