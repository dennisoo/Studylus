#eval Studylus.check "firstDrop []" (firstDrop []) none
#eval Studylus.check "firstDrop [-4]" (firstDrop [-4]) none
#eval Studylus.check "firstDrop [0, 0]" (firstDrop [0, 0]) none
#eval Studylus.check "firstDrop [3, 1, -2]" (firstDrop [3, 1, -2]) (some (3, 1))
#eval Studylus.check "firstDrop [-2, 0, 0, -1]" (firstDrop [-2, 0, 0, -1]) (some (0, -1))
#eval Studylus.check "firstDrop [-2, -1, 3]" (firstDrop [-2, -1, 3]) none
#eval Studylus.check "firstDrop [4, 4, 1, 0]" (firstDrop [4, 4, 1, 0]) (some (4, 1))
