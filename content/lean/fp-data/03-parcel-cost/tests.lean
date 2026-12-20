def none0 : Parcel := { weight := 0, express := false }
def fast0 : Parcel := { weight := 0, express := true }
#eval Studylus.check "Parcel.cost { weight := 3, express := false }" (Parcel.cost { weight := 3, express := false }) 6
#eval Studylus.check "Parcel.cost { weight := 3, express := true }" (Parcel.cost { weight := 3, express := true }) 16
#eval Studylus.check "Parcel.cost none0" (Parcel.cost none0) 0
#eval Studylus.check "Parcel.cost fast0" (Parcel.cost fast0) 10
#eval Studylus.check "Parcel.cost { weight := 10, express := true }" (Parcel.cost { weight := 10, express := true }) 30
