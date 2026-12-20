def obs (b : CBool) : Bool := b Bool true false

def ch : Nat -> Church
  | 0 => fun _ _ z => z
  | n + 1 => fun α f z => f (ch n α f z)

#eval Studylus.check "CBool.toBool (CBool.or CBool.fls CBool.tru)" (CBool.toBool (CBool.or CBool.fls CBool.tru)) true
#eval Studylus.check "CBool.toBool (CBool.and CBool.fls CBool.tru)" (CBool.toBool (CBool.and CBool.fls CBool.tru)) false
#eval Studylus.check "obs (CBool.not CBool.tru)" (obs (CBool.not CBool.tru)) false
#eval Studylus.check "obs (CBool.not CBool.fls)" (obs (CBool.not CBool.fls)) true
#eval Studylus.check "obs (CBool.not (CBool.not CBool.tru))" (obs (CBool.not (CBool.not CBool.tru))) true
#eval Studylus.check "obs (CBool.and CBool.tru CBool.tru)" (obs (CBool.and CBool.tru CBool.tru)) true
#eval Studylus.check "obs (CBool.and CBool.tru CBool.fls)" (obs (CBool.and CBool.tru CBool.fls)) false
#eval Studylus.check "obs (CBool.and CBool.fls CBool.tru)" (obs (CBool.and CBool.fls CBool.tru)) false
#eval Studylus.check "obs (CBool.and CBool.fls CBool.fls)" (obs (CBool.and CBool.fls CBool.fls)) false
#eval Studylus.check "obs (CBool.or CBool.tru CBool.tru)" (obs (CBool.or CBool.tru CBool.tru)) true
#eval Studylus.check "obs (CBool.or CBool.tru CBool.fls)" (obs (CBool.or CBool.tru CBool.fls)) true
#eval Studylus.check "obs (CBool.or CBool.fls CBool.tru)" (obs (CBool.or CBool.fls CBool.tru)) true
#eval Studylus.check "obs (CBool.or CBool.fls CBool.fls)" (obs (CBool.or CBool.fls CBool.fls)) false
#eval Studylus.check "obs (CBool.xor CBool.tru CBool.tru)" (obs (CBool.xor CBool.tru CBool.tru)) false
#eval Studylus.check "obs (CBool.xor CBool.tru CBool.fls)" (obs (CBool.xor CBool.tru CBool.fls)) true
#eval Studylus.check "obs (CBool.xor CBool.fls CBool.tru)" (obs (CBool.xor CBool.fls CBool.tru)) true
#eval Studylus.check "obs (CBool.xor CBool.fls CBool.fls)" (obs (CBool.xor CBool.fls CBool.fls)) false
#eval Studylus.check "CBool.and CBool.tru CBool.fls with text" ((CBool.and CBool.tru CBool.fls) String "yes" "no") "no"
#eval Studylus.check "CBool.or CBool.fls CBool.tru with text" ((CBool.or CBool.fls CBool.tru) String "yes" "no") "yes"
#eval Studylus.check "CBool.xor CBool.tru CBool.tru with numbers" ((CBool.xor CBool.tru CBool.tru) Nat 1 2) 2
#eval Studylus.check "CBool.not CBool.fls with a list" ((CBool.not CBool.fls) (List Nat) [1] [2]) [1]
#eval Studylus.check "obs (CBool.and (CBool.or CBool.tru CBool.fls) (CBool.not CBool.fls))" (obs (CBool.and (CBool.or CBool.tru CBool.fls) (CBool.not CBool.fls))) true
#eval Studylus.check "obs (CBool.xor (CBool.not CBool.fls) (CBool.and CBool.tru CBool.tru))" (obs (CBool.xor (CBool.not CBool.fls) (CBool.and CBool.tru CBool.tru))) false
#eval Studylus.check "CBool.choose (CBool.not CBool.fls) 10 20" (CBool.choose (CBool.not CBool.fls) 10 20) 10
#eval Studylus.check "CBool.choose (CBool.not CBool.tru) 10 20" (CBool.choose (CBool.not CBool.tru) 10 20) 20
#eval Studylus.check "CBool.choose (CBool.and CBool.tru CBool.fls) 1 2" (CBool.choose (CBool.and CBool.tru CBool.fls) 1 2) 2
#eval Studylus.check "CBool.choose (CBool.or CBool.tru CBool.fls) 1 2" (CBool.choose (CBool.or CBool.tru CBool.fls) 1 2) 1
#eval Studylus.check "obs (Church.isZero (ch 0))" (obs (Church.isZero (ch 0))) true
#eval Studylus.check "obs (Church.isZero (ch 1))" (obs (Church.isZero (ch 1))) false
#eval Studylus.check "obs (Church.isZero (ch 2))" (obs (Church.isZero (ch 2))) false
#eval Studylus.check "obs (Church.isZero (ch 5))" (obs (Church.isZero (ch 5))) false
#eval Studylus.check "Church.isZero (ch 0) with text" ((Church.isZero (ch 0)) String "zero" "positive") "zero"
#eval Studylus.check "Church.isZero (ch 3) with text" ((Church.isZero (ch 3)) String "zero" "positive") "positive"
#eval Studylus.check "obs (Church.isEven (ch 0))" (obs (Church.isEven (ch 0))) true
#eval Studylus.check "obs (Church.isEven (ch 1))" (obs (Church.isEven (ch 1))) false
#eval Studylus.check "obs (Church.isEven (ch 2))" (obs (Church.isEven (ch 2))) true
#eval Studylus.check "obs (Church.isEven (ch 3))" (obs (Church.isEven (ch 3))) false
#eval Studylus.check "obs (Church.isEven (ch 4))" (obs (Church.isEven (ch 4))) true
#eval Studylus.check "obs (Church.isEven (ch 7))" (obs (Church.isEven (ch 7))) false
#eval Studylus.check "Church.isEven (ch 6) with text" ((Church.isEven (ch 6)) String "even" "odd") "even"
#eval Studylus.check "Church.isEven (ch 5) with text" ((Church.isEven (ch 5)) String "even" "odd") "odd"
#eval Studylus.check "CBool.choose (Church.isEven (ch 4)) 100 200" (CBool.choose (Church.isEven (ch 4)) 100 200) 100
