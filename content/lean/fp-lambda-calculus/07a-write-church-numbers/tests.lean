def ch : Nat -> Church
  | 0 => fun _ _ z => z
  | n + 1 => fun α f z => f (ch n α f z)

#eval Studylus.check "(Church.succ (ch 0)).toNat" ((Church.succ (ch 0)).toNat) 1
#eval Studylus.check "(Church.succ (ch 1)).toNat" ((Church.succ (ch 1)).toNat) 2
#eval Studylus.check "(Church.succ (ch 4)).toNat" ((Church.succ (ch 4)).toNat) 5
#eval Studylus.check "(Church.add (ch 0) (ch 0)).toNat" ((Church.add (ch 0) (ch 0)).toNat) 0
#eval Studylus.check "(Church.add (ch 0) (ch 3)).toNat" ((Church.add (ch 0) (ch 3)).toNat) 3
#eval Studylus.check "(Church.add (ch 3) (ch 0)).toNat" ((Church.add (ch 3) (ch 0)).toNat) 3
#eval Studylus.check "(Church.add (ch 2) (ch 3)).toNat" ((Church.add (ch 2) (ch 3)).toNat) 5
#eval Studylus.check "(Church.add (ch 4) (ch 1)).toNat" ((Church.add (ch 4) (ch 1)).toNat) 5
#eval Studylus.check "(Church.add (ch 5) (ch 5)).toNat" ((Church.add (ch 5) (ch 5)).toNat) 10
#eval Studylus.check "(Church.mul (ch 0) (ch 5)).toNat" ((Church.mul (ch 0) (ch 5)).toNat) 0
#eval Studylus.check "(Church.mul (ch 5) (ch 0)).toNat" ((Church.mul (ch 5) (ch 0)).toNat) 0
#eval Studylus.check "(Church.mul (ch 1) (ch 4)).toNat" ((Church.mul (ch 1) (ch 4)).toNat) 4
#eval Studylus.check "(Church.mul (ch 4) (ch 1)).toNat" ((Church.mul (ch 4) (ch 1)).toNat) 4
#eval Studylus.check "(Church.mul (ch 2) (ch 3)).toNat" ((Church.mul (ch 2) (ch 3)).toNat) 6
#eval Studylus.check "(Church.mul (ch 3) (ch 3)).toNat" ((Church.mul (ch 3) (ch 3)).toNat) 9
#eval Studylus.check "(Church.mul (ch 4) (ch 2)).toNat" ((Church.mul (ch 4) (ch 2)).toNat) 8
#eval Studylus.check "(Church.pow (ch 2) (ch 3)).toNat" ((Church.pow (ch 2) (ch 3)).toNat) 8
#eval Studylus.check "(Church.pow (ch 3) (ch 2)).toNat" ((Church.pow (ch 3) (ch 2)).toNat) 9
#eval Studylus.check "(Church.pow (ch 5) (ch 0)).toNat" ((Church.pow (ch 5) (ch 0)).toNat) 1
#eval Studylus.check "(Church.pow (ch 0) (ch 0)).toNat" ((Church.pow (ch 0) (ch 0)).toNat) 1
#eval Studylus.check "(Church.pow (ch 0) (ch 3)).toNat" ((Church.pow (ch 0) (ch 3)).toNat) 0
#eval Studylus.check "(Church.pow (ch 1) (ch 5)).toNat" ((Church.pow (ch 1) (ch 5)).toNat) 1
#eval Studylus.check "(Church.pow (ch 2) (ch 1)).toNat" ((Church.pow (ch 2) (ch 1)).toNat) 2
#eval Studylus.check "(Church.pow (ch 2) (ch 4)).toNat" ((Church.pow (ch 2) (ch 4)).toNat) 16
#eval Studylus.check "Church.isZero (ch 0)" (Church.isZero (ch 0)) true
#eval Studylus.check "Church.isZero (ch 1)" (Church.isZero (ch 1)) false
#eval Studylus.check "Church.isZero (ch 2)" (Church.isZero (ch 2)) false
#eval Studylus.check "Church.isZero (ch 3)" (Church.isZero (ch 3)) false
#eval Studylus.check "Church.isZero (Church.succ Church.zero)" (Church.isZero (Church.succ Church.zero)) false
#eval Studylus.check "Church.add (ch 2) (ch 3) with \"a\" appended" ((Church.add (ch 2) (ch 3)) String (fun s => s ++ "a") "") "aaaaa"
#eval Studylus.check "Church.mul (ch 2) (ch 3) with 0 :: l" ((Church.mul (ch 2) (ch 3)) (List Nat) (fun l => 0 :: l) []) [0, 0, 0, 0, 0, 0]
#eval Studylus.check "Church.pow (ch 2) (ch 3) doubling" ((Church.pow (ch 2) (ch 3)) Nat (fun k => k * 2) 1) 256
