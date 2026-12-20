def pen : Order := { item := "pen", qty := 10, cents := 50, express := true }
def desk : Order := { item := "desk", qty := 1, cents := 1000, express := false }
def lamp : Order := { item := "lamp", qty := 3, cents := 400, express := true }
def cable : Order := { item := "cable", qty := 0, cents := 999, express := true }
def chair : Order := { item := "chair", qty := 2, cents := 499, express := false }
def all5 : List Order := [pen, desk, lamp, cable, chair]

#eval Studylus.check "expressRevenue []" (expressRevenue ([] : List Order)) 0
#eval Studylus.check "expressRevenue [desk, chair]" (expressRevenue [desk, chair]) 0
#eval Studylus.check "expressRevenue [lamp]" (expressRevenue [lamp]) 1200
#eval Studylus.check "expressRevenue [cable]" (expressRevenue [cable]) 0
#eval Studylus.check "expressRevenue all5" (expressRevenue all5) 1700
#eval Studylus.check "bigOrderItems []" (bigOrderItems ([] : List Order)) ([] : List String)
#eval Studylus.check "bigOrderItems [pen, chair]" (bigOrderItems [pen, chair]) ([] : List String)
#eval Studylus.check "bigOrderItems [desk]" (bigOrderItems [desk]) ["desk"]
#eval Studylus.check "bigOrderItems all5" (bigOrderItems all5) ["desk", "lamp"]
#eval Studylus.check "bigOrderItems [lamp, desk]" (bigOrderItems [lamp, desk]) ["lamp", "desk"]
#eval Studylus.check "bigUnits []" (bigUnits ([] : List Order)) 0
#eval Studylus.check "bigUnits [pen, chair]" (bigUnits [pen, chair]) 0
#eval Studylus.check "bigUnits all5" (bigUnits all5) 4
