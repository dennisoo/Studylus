#eval Studylus.check "riseSamples [1, 4, 2]" (riseSamples [1, 4, 2]) ([3, -2])
#eval Studylus.check "riseSamples []" (riseSamples []) []
#eval Studylus.check "riseSamples [-7]" (riseSamples [-7]) []
#eval Studylus.check "riseSamples [0, 0]" (riseSamples [0, 0]) [0]
#eval Studylus.check "riseSamples [-3, 0, 5]" (riseSamples [-3, 0, 5]) ([3, 5])
#eval Studylus.check "riseSamples [6, 6, 3, -1, 2]" (riseSamples [6, 6, 3, -1, 2]) ([0, -3, -4, 3])
