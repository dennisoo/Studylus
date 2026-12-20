#eval Studylus.check "uniqueOk (fun xs => xs.eraseDups) [3, 1, 3, 2, 1]" (uniqueOk (fun xs => xs.eraseDups) [3, 1, 3, 2, 1]) true
#eval Studylus.check "uniqueOk (fun xs => xs.eraseDups) []" (uniqueOk (fun xs => xs.eraseDups) []) true
#eval Studylus.check "uniqueOk (fun xs => xs.eraseDups) [5]" (uniqueOk (fun xs => xs.eraseDups) [5]) true
#eval Studylus.check "uniqueOk (fun _ => []) [1, 2]" (uniqueOk (fun _ => []) [1, 2]) false
#eval Studylus.check "uniqueOk (fun _ => []) []" (uniqueOk (fun _ => []) []) true
#eval Studylus.check "uniqueOk (fun xs => xs) [1, 2, 3]" (uniqueOk (fun xs => xs) [1, 2, 3]) true
#eval Studylus.check "uniqueOk (fun xs => xs) [1, 1]" (uniqueOk (fun xs => xs) [1, 1]) false
#eval Studylus.check "uniqueOk (fun xs => xs.eraseDups.mergeSort) [3, 1, 2]" (uniqueOk (fun xs => xs.eraseDups.mergeSort) [3, 1, 2]) false
#eval Studylus.check "uniqueOk (fun xs => xs.eraseDups.mergeSort) [1, 2, 3]" (uniqueOk (fun xs => xs.eraseDups.mergeSort) [1, 2, 3]) true
#eval Studylus.check "uniqueOk (fun xs => xs.eraseDups.reverse) [1, 2]" (uniqueOk (fun xs => xs.eraseDups.reverse) [1, 2]) false
#eval Studylus.check "uniqueOk (fun xs => xs.eraseDups.reverse) [7]" (uniqueOk (fun xs => xs.eraseDups.reverse) [7]) true
#eval Studylus.check "uniqueOk (fun xs => xs.filter (fun x => xs.count x == 1)) [1, 2, 2]" (uniqueOk (fun xs => xs.filter (fun x => xs.count x == 1)) [1, 2, 2]) false
#eval Studylus.check "uniqueOk (fun xs => xs.filter (fun x => xs.count x == 1)) [1, 2, 3]" (uniqueOk (fun xs => xs.filter (fun x => xs.count x == 1)) [1, 2, 3]) true
#eval Studylus.check "uniqueOk (fun xs => xs.eraseDups ++ [9]) [1, 2]" (uniqueOk (fun xs => xs.eraseDups ++ [9]) [1, 2]) false
#eval Studylus.check "uniqueOk (fun xs => xs.eraseDups ++ [9]) [9, 1]" (uniqueOk (fun xs => xs.eraseDups ++ [9]) [9, 1]) false
#eval Studylus.check "uniqueOk (fun xs => xs.reverse.eraseDups.reverse) [1, 2, 1]" (uniqueOk (fun xs => xs.reverse.eraseDups.reverse) [1, 2, 1]) true
