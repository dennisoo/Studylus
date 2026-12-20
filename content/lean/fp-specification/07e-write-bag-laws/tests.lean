def addNoRepeat (x : Nat) (b : List Nat) : List Nat := if b.contains x then b else x :: b
def addTwoValues (x : Nat) (b : List Nat) : List Nat := x :: (x + 1) :: b
def removeEvery (x : Nat) (b : List Nat) : List Nat := b.filter (fun z => z != x)
def removeFirstItem (_ : Nat) (b : List Nat) : List Nat := b.drop 1
def countYesNo (x : Nat) (b : List Nat) : Nat := if b.contains x then 1 else 0
def countOneForEmpty (x : Nat) (b : List Nat) : Nat := if b.isEmpty then 1 else b.count x

#eval Studylus.check "emptyLaw bagCount 5" (emptyLaw bagCount 5) true
#eval Studylus.check "emptyLaw countYesNo 5" (emptyLaw countYesNo 5) true
#eval Studylus.check "emptyLaw countOneForEmpty 5" (emptyLaw countOneForEmpty 5) false
#eval Studylus.check "addLaws bagAdd bagCount 3 3 [3]" (addLaws bagAdd bagCount 3 3 [3]) true
#eval Studylus.check "addLaws bagAdd bagCount 3 4 [3, 4, 4]" (addLaws bagAdd bagCount 3 4 [3, 4, 4]) true
#eval Studylus.check "addLaws bagAdd bagCount 3 3 []" (addLaws bagAdd bagCount 3 3 []) true
#eval Studylus.check "addLaws addNoRepeat bagCount 3 3 [3]" (addLaws addNoRepeat bagCount 3 3 [3]) false
#eval Studylus.check "addLaws addNoRepeat bagCount 3 3 []" (addLaws addNoRepeat bagCount 3 3 []) true
#eval Studylus.check "addLaws addTwoValues bagCount 1 2 []" (addLaws addTwoValues bagCount 1 2 []) false
#eval Studylus.check "addLaws addTwoValues bagCount 1 1 []" (addLaws addTwoValues bagCount 1 1 []) true
#eval Studylus.check "addLaws bagAdd countYesNo 3 3 [3]" (addLaws bagAdd countYesNo 3 3 [3]) false
#eval Studylus.check "removeLaws bagRemove bagCount 3 3 [3, 3]" (removeLaws bagRemove bagCount 3 3 [3, 3]) true
#eval Studylus.check "removeLaws bagRemove bagCount 3 3 []" (removeLaws bagRemove bagCount 3 3 []) true
#eval Studylus.check "removeLaws bagRemove bagCount 3 4 [4, 3]" (removeLaws bagRemove bagCount 3 4 [4, 3]) true
#eval Studylus.check "removeLaws removeEvery bagCount 3 3 [3, 3]" (removeLaws removeEvery bagCount 3 3 [3, 3]) false
#eval Studylus.check "removeLaws removeEvery bagCount 3 3 [3]" (removeLaws removeEvery bagCount 3 3 [3]) true
#eval Studylus.check "removeLaws removeFirstItem bagCount 9 1 [1]" (removeLaws removeFirstItem bagCount 9 1 [1]) false
#eval Studylus.check "removeLaws removeFirstItem bagCount 3 3 [3, 5]" (removeLaws removeFirstItem bagCount 3 3 [3, 5]) true
#eval Studylus.check "removeLaws bagAdd bagCount 3 3 []" (removeLaws bagAdd bagCount 3 3 []) false
#eval Studylus.check "bagOk bagAdd bagRemove bagCount 3 4 [3, 4, 4]" (bagOk bagAdd bagRemove bagCount 3 4 [3, 4, 4]) true
#eval Studylus.check "bagOk bagAdd bagRemove bagCount 5 5 []" (bagOk bagAdd bagRemove bagCount 5 5 []) true
#eval Studylus.check "bagOk addNoRepeat bagRemove bagCount 3 3 [3]" (bagOk addNoRepeat bagRemove bagCount 3 3 [3]) false
#eval Studylus.check "bagOk bagAdd removeEvery bagCount 3 3 [3, 3]" (bagOk bagAdd removeEvery bagCount 3 3 [3, 3]) false
#eval Studylus.check "bagOk bagAdd bagRemove countOneForEmpty 5 5 []" (bagOk bagAdd bagRemove countOneForEmpty 5 5 []) false
