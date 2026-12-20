#eval Studylus.check "billableHours 0" (billableHours 0) 0
#eval Studylus.check "billableHours 1" (billableHours 1) 1
#eval Studylus.check "billableHours 60" (billableHours 60) 1
#eval Studylus.check "billableHours 61" (billableHours 61) 2
#eval Studylus.check "billableHours 150" (billableHours 150) 3
#eval Studylus.check "baseFee 0" (baseFee 0) 0
#eval Studylus.check "baseFee 1" (baseFee 1) 4
#eval Studylus.check "baseFee 2" (baseFee 2) 7
#eval Studylus.check "baseFee 6" (baseFee 6) 19
#eval Studylus.check "baseFee 8" (baseFee 8) 25
#eval Studylus.check "parkingFee 0 false" (parkingFee 0 false) 0
#eval Studylus.check "parkingFee 61 false" (parkingFee 61 false) 7
#eval Studylus.check "parkingFee 360 false" (parkingFee 360 false) 19
#eval Studylus.check "parkingFee 361 false" (parkingFee 361 false) 20
#eval Studylus.check "parkingFee 1440 false" (parkingFee 1440 false) 20
#eval Studylus.check "parkingFee 61 true" (parkingFee 61 true) 3
#eval Studylus.check "parkingFee 361 true" (parkingFee 361 true) 10
#eval Studylus.check "parkingFee 0 true" (parkingFee 0 true) 0
#eval Studylus.check "receipt 61 false" (receipt 61 false) "2 h: 7 EUR"
#eval Studylus.check "receipt 0 false" (receipt 0 false) "0 h: 0 EUR"
#eval Studylus.check "receipt 400 true" (receipt 400 true) "7 h: 10 EUR"
