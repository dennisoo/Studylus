def cityR : Rental := { bike := .city, hours := 5, member := true }
def lowE : Rental := { bike := .electric 10, hours := 2, member := false }
def fullE : Rental := { bike := .electric 20, hours := 1, member := true }
#eval Studylus.check "Bike.hourlyRate Bike.city" (Bike.hourlyRate Bike.city) 3
#eval Studylus.check "Bike.hourlyRate (Bike.electric 50)" (Bike.hourlyRate (Bike.electric 50)) 5
#eval Studylus.check "Bike.hourlyRate (Bike.cargo 100)" (Bike.hourlyRate (Bike.cargo 100)) 4
#eval Studylus.check "Bike.hourlyRate (Bike.cargo 101)" (Bike.hourlyRate (Bike.cargo 101)) 7
#eval Studylus.check "Bike.hourlyRate (Bike.cargo 0)" (Bike.hourlyRate (Bike.cargo 0)) 4
#eval Studylus.check "Rental.price { bike := Bike.city, hours := 5, member := true }" (Rental.price { bike := Bike.city, hours := 5, member := true }) 12
#eval Studylus.check "Rental.price { bike := Bike.city, hours := 5, member := false }" (Rental.price { bike := Bike.city, hours := 5, member := false }) 15
#eval Studylus.check "Rental.price { bike := Bike.city, hours := 1, member := true }" (Rental.price { bike := Bike.city, hours := 1, member := true }) 2
#eval Studylus.check "Rental.price { bike := Bike.electric 80, hours := 4, member := false }" (Rental.price { bike := Bike.electric 80, hours := 4, member := false }) 20
#eval Studylus.check "Rental.price { bike := Bike.cargo 150, hours := 0, member := true }" (Rental.price { bike := Bike.cargo 150, hours := 0, member := true }) 0
#eval Studylus.check "Rental.extend cityR 2" (Rental.extend cityR 2) { bike := Bike.city, hours := 7, member := true }
#eval Studylus.check "Rental.extend lowE 0" (Rental.extend lowE 0) lowE
#eval Studylus.check "Rental.extend { bike := Bike.cargo 90, hours := 1, member := false } 3" (Rental.extend { bike := Bike.cargo 90, hours := 1, member := false } 3) { bike := Bike.cargo 90, hours := 4, member := false }
#eval Studylus.check "Rental.canStart cityR" (Rental.canStart cityR) true
#eval Studylus.check "Rental.canStart lowE" (Rental.canStart lowE) false
#eval Studylus.check "Rental.canStart fullE" (Rental.canStart fullE) true
#eval Studylus.check "Rental.canStart { bike := Bike.electric 19, hours := 1, member := true }" (Rental.canStart { bike := Bike.electric 19, hours := 1, member := true }) false
#eval Studylus.check "Rental.canStart { bike := Bike.city, hours := 0, member := false }" (Rental.canStart { bike := Bike.city, hours := 0, member := false }) false
#eval Studylus.check "Rental.canStart { bike := Bike.electric 100, hours := 0, member := false }" (Rental.canStart { bike := Bike.electric 100, hours := 0, member := false }) false
#eval Studylus.check "Rental.canStart { bike := Bike.cargo 500, hours := 1, member := false }" (Rental.canStart { bike := Bike.cargo 500, hours := 1, member := false }) true
#eval Studylus.check "Rental.quote cityR" (Rental.quote cityR) (some 12)
#eval Studylus.check "Rental.quote lowE" (Rental.quote lowE) none
#eval Studylus.check "Rental.quote fullE" (Rental.quote fullE) (some 4)
#eval Studylus.check "Rental.quote { bike := Bike.city, hours := 0, member := false }" (Rental.quote { bike := Bike.city, hours := 0, member := false }) none
#eval Studylus.check "Bike.charge (Bike.electric 7)" (Bike.charge (Bike.electric 7)) (Bike.electric 100)
#eval Studylus.check "Bike.charge Bike.city" (Bike.charge Bike.city) Bike.city
#eval Studylus.check "Bike.charge (Bike.cargo 40)" (Bike.charge (Bike.cargo 40)) (Bike.cargo 40)
#eval Studylus.check "Rental.recharge lowE" (Rental.recharge lowE) { bike := Bike.electric 100, hours := 2, member := false }
#eval Studylus.check "Rental.recharge cityR" (Rental.recharge cityR) cityR
#eval Studylus.check "Rental.recharge { bike := Bike.electric 5, hours := 3, member := true }" (Rental.recharge { bike := Bike.electric 5, hours := 3, member := true }) { bike := Bike.electric 100, hours := 3, member := true }
#eval Studylus.check "Rental.bestQuote cityR" (Rental.bestQuote cityR) (some 12)
#eval Studylus.check "Rental.bestQuote lowE" (Rental.bestQuote lowE) (some 10)
#eval Studylus.check "Rental.bestQuote { bike := Bike.electric 10, hours := 2, member := false }" (Rental.bestQuote { bike := Bike.electric 10, hours := 2, member := false }) (some 10)
#eval Studylus.check "Rental.bestQuote { bike := Bike.electric 3, hours := 0, member := false }" (Rental.bestQuote { bike := Bike.electric 3, hours := 0, member := false }) none
#eval Studylus.check "Rental.bestQuote { bike := Bike.city, hours := 0, member := true }" (Rental.bestQuote { bike := Bike.city, hours := 0, member := true }) none
