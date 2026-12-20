#eval Studylus.check "insertOk insertSorted 3 [1, 5]" (insertOk insertSorted 3 [1, 5]) true
#eval Studylus.check "insertOk insertSorted 3 []" (insertOk insertSorted 3 []) true
#eval Studylus.check "insertOk insertSorted 5 [5, 5]" (insertOk insertSorted 5 [5, 5]) true
#eval Studylus.check "insertOk insertSorted 9 [1, 5]" (insertOk insertSorted 9 [1, 5]) true
#eval Studylus.check "insertOk insertSorted 3 [5, 1]" (insertOk insertSorted 3 [5, 1]) true
#eval Studylus.check "insertOk (fun x xs => xs ++ [x]) 3 [1, 5]" (insertOk (fun x xs => xs ++ [x]) 3 [1, 5]) false
#eval Studylus.check "insertOk (fun x xs => xs ++ [x]) 9 [1, 5]" (insertOk (fun x xs => xs ++ [x]) 9 [1, 5]) true
#eval Studylus.check "insertOk (fun x xs => xs ++ [x]) 3 [5, 1]" (insertOk (fun x xs => xs ++ [x]) 3 [5, 1]) true
#eval Studylus.check "insertOk (fun x xs => x :: xs) 3 [1, 5]" (insertOk (fun x xs => x :: xs) 3 [1, 5]) false
#eval Studylus.check "insertOk (fun x xs => x :: xs) 0 [1, 5]" (insertOk (fun x xs => x :: xs) 0 [1, 5]) true
#eval Studylus.check "insertOk (fun _ xs => xs) 3 [1, 5]" (insertOk (fun _ xs => xs) 3 [1, 5]) false
#eval Studylus.check "insertOk (fun x xs => (insertSorted x xs).eraseDups) 5 [5]" (insertOk (fun x xs => (insertSorted x xs).eraseDups) 5 [5]) false
#eval Studylus.check "insertOk (fun x xs => (insertSorted x xs).eraseDups) 3 [1, 5]" (insertOk (fun x xs => (insertSorted x xs).eraseDups) 3 [1, 5]) true
#eval Studylus.check "insertOk (fun x xs => insertSorted (x + 1) xs) 3 [1, 5]" (insertOk (fun x xs => insertSorted (x + 1) xs) 3 [1, 5]) false
#eval Studylus.check "insertOk (fun x xs => List.replicate (xs.length + 1) x) 3 [1, 5]" (insertOk (fun x xs => List.replicate (xs.length + 1) x) 3 [1, 5]) false
#eval Studylus.check "insertAllOk insertSorted [3, 1, 2]" (insertAllOk insertSorted [3, 1, 2]) true
#eval Studylus.check "insertAllOk insertSorted []" (insertAllOk insertSorted []) true
#eval Studylus.check "insertAllOk insertSorted [2, 2, 1]" (insertAllOk insertSorted [2, 2, 1]) true
#eval Studylus.check "insertAllOk (fun x xs => xs ++ [x]) [3, 1, 2]" (insertAllOk (fun x xs => xs ++ [x]) [3, 1, 2]) false
#eval Studylus.check "insertAllOk (fun x xs => xs ++ [x]) [1, 2, 3]" (insertAllOk (fun x xs => xs ++ [x]) [1, 2, 3]) true
#eval Studylus.check "insertAllOk (fun x xs => x :: xs) [1, 2, 3]" (insertAllOk (fun x xs => x :: xs) [1, 2, 3]) false
#eval Studylus.check "insertAllOk (fun x xs => x :: xs) [3]" (insertAllOk (fun x xs => x :: xs) [3]) true
#eval Studylus.check "insertAllOk (fun _ xs => xs) [4, 5]" (insertAllOk (fun _ xs => xs) [4, 5]) false
#eval Studylus.check "insertAllOk (fun x xs => insertSorted (x + 1) xs) [3, 1, 2]" (insertAllOk (fun x xs => insertSorted (x + 1) xs) [3, 1, 2]) false
