#eval Studylus.check "Stats.empty" (Stats.empty) { count := 0, total := 0, smallest := none, largest := none, last := none, run := 0, longest := 0 }
#eval Studylus.check "Stats.add Stats.empty 5" (Stats.add Stats.empty 5) { count := 1, total := 5, smallest := (some 5), largest := (some 5), last := (some 5), run := 1, longest := 1 }
#eval Studylus.check "Stats.add (Stats.add Stats.empty 5) 7" (Stats.add (Stats.add Stats.empty 5) 7) { count := 2, total := 12, smallest := (some 5), largest := (some 7), last := (some 7), run := 2, longest := 2 }
#eval Studylus.check "Stats.add (Stats.add (Stats.add Stats.empty 5) 7) 3" (Stats.add (Stats.add (Stats.add Stats.empty 5) 7) 3) { count := 3, total := 15, smallest := (some 3), largest := (some 7), last := (some 3), run := 1, longest := 2 }
#eval Studylus.check "Stats.add (Stats.add (Stats.add (Stats.add Stats.empty 5) 7) 3) 3" (Stats.add (Stats.add (Stats.add (Stats.add Stats.empty 5) 7) 3) 3) { count := 4, total := 18, smallest := (some 3), largest := (some 7), last := (some 3), run := 1, longest := 2 }
#eval Studylus.check "Stats.add Stats.empty (-4)" (Stats.add Stats.empty (-4)) { count := 1, total := (-4), smallest := (some (-4)), largest := (some (-4)), last := (some (-4)), run := 1, longest := 1 }
#eval Studylus.check "Stats.addAll Stats.empty []" (Stats.addAll Stats.empty []) { count := 0, total := 0, smallest := none, largest := none, last := none, run := 0, longest := 0 }
#eval Studylus.check "Stats.addAll Stats.empty [5, 7, 3]" (Stats.addAll Stats.empty [5, 7, 3]) { count := 3, total := 15, smallest := (some 3), largest := (some 7), last := (some 3), run := 1, longest := 2 }
#eval Studylus.check "Stats.addAll (Stats.add Stats.empty 5) [7]" (Stats.addAll (Stats.add Stats.empty 5) [7]) { count := 2, total := 12, smallest := (some 5), largest := (some 7), last := (some 7), run := 2, longest := 2 }
#eval Studylus.check "Stats.report Stats.empty" (Stats.report Stats.empty) { count := 0, total := 0, spread := 0, longestRise := 0 }
#eval Studylus.check "Stats.report { count := 3, total := 15, smallest := some 3, largest := some 7, last := some 3, run := 1, longest := 2 }" (Stats.report { count := 3, total := 15, smallest := some 3, largest := some 7, last := some 3, run := 1, longest := 2 }) { count := 3, total := 15, spread := 4, longestRise := 2 }
#eval Studylus.check "Stats.report { count := 2, total := -9, smallest := some (-6), largest := some (-3), last := some (-3), run := 2, longest := 2 }" (Stats.report { count := 2, total := -9, smallest := some (-6), largest := some (-3), last := some (-3), run := 2, longest := 2 }) { count := 2, total := (-9), spread := 3, longestRise := 2 }
#eval Studylus.check "analyse []" (analyse []) { count := 0, total := 0, spread := 0, longestRise := 0 }
#eval Studylus.check "analyse [4]" (analyse [4]) { count := 1, total := 4, spread := 0, longestRise := 1 }
#eval Studylus.check "analyse [-3]" (analyse [-3]) { count := 1, total := (-3), spread := 0, longestRise := 1 }
#eval Studylus.check "analyse [3, 1, 4, 1, 5, 9, 2, 6]" (analyse [3, 1, 4, 1, 5, 9, 2, 6]) { count := 8, total := 31, spread := 8, longestRise := 3 }
#eval Studylus.check "analyse [1, 2, 3, 4]" (analyse [1, 2, 3, 4]) { count := 4, total := 10, spread := 3, longestRise := 4 }
#eval Studylus.check "analyse [4, 3, 2, 1]" (analyse [4, 3, 2, 1]) { count := 4, total := 10, spread := 3, longestRise := 1 }
#eval Studylus.check "analyse [5, 5, 5]" (analyse [5, 5, 5]) { count := 3, total := 15, spread := 0, longestRise := 1 }
#eval Studylus.check "analyse [2, 7]" (analyse [2, 7]) { count := 2, total := 9, spread := 5, longestRise := 2 }
#eval Studylus.check "analyse [-5, -2, -9, -1, 0, 3, -4]" (analyse [-5, -2, -9, -1, 0, 3, -4]) { count := 7, total := (-18), spread := 12, longestRise := 4 }
#eval Studylus.check "analyse [10, -10]" (analyse [10, -10]) { count := 2, total := 0, spread := 20, longestRise := 1 }
#eval Studylus.check "analyse [1, 2, 2, 3, 4, 0, 1, 2, 3, 4, 5, 6, 0]" (analyse [1, 2, 2, 3, 4, 0, 1, 2, 3, 4, 5, 6, 0]) { count := 13, total := 33, spread := 6, longestRise := 7 }
#eval Studylus.check "analyse [0, 0, 1, 0, 1, 2]" (analyse [0, 0, 1, 0, 1, 2]) { count := 6, total := 4, spread := 2, longestRise := 3 }
#eval Studylus.check "analyse [7, 3, 9, 3, 9, 12, 1]" (analyse [7, 3, 9, 3, 9, 12, 1]) { count := 7, total := 44, spread := 11, longestRise := 3 }
#eval Studylus.check "(analyse [2, 7]).render" ((analyse [2, 7]).render) "2 values, total 9, spread 5, longest rise 2"
#eval Studylus.check "(analyse [-5, -2, -9, -1, 0, 3, -4]).render" ((analyse [-5, -2, -9, -1, 0, 3, -4]).render) "7 values, total -18, spread 12, longest rise 4"
#eval Studylus.check "(analyse []).render" ((analyse []).render) "0 values, total 0, spread 0, longest rise 0"
#eval Studylus.check "analyse ((List.range 300000).map Int.ofNat)" (analyse ((List.range 300000).map Int.ofNat)) { count := 300000, total := 44999850000, spread := 299999, longestRise := 300000 }
#eval Studylus.check "analyse ((List.range 300000).map (fun i => if i % 3 == 2 then (0 : Int) else Int.ofNat i))" (analyse ((List.range 300000).map (fun i => if i % 3 == 2 then (0 : Int) else Int.ofNat i))) { count := 300000, total := 29999800000, spread := 299998, longestRise := 3 }
