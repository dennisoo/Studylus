#eval Studylus.check "litPositions []" (litPositions []) []
#eval Studylus.check "litPositions [true]" (litPositions [true]) [0]
#eval Studylus.check "litPositions [false, false]" (litPositions [false, false]) []
#eval Studylus.check "litPositions [false, true]" (litPositions [false, true]) [1]
#eval Studylus.check "litPositions [true, false, true, true]" (litPositions [true, false, true, true]) ([0, 2, 3])
#eval Studylus.check "(litPositions (List.replicate 100000 true)).length" ((litPositions (List.replicate 100000 true)).length) 100000
