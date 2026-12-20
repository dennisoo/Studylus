def fast : Parcel := { weight := 3, express := true }
#eval Studylus.check "Parcel.addWeight { weight := 3, express := true } 2" (Parcel.addWeight { weight := 3, express := true } 2) { weight := 5, express := true }
#eval Studylus.check "Parcel.addWeight fast 0" (Parcel.addWeight fast 0) { weight := 3, express := true }
#eval Studylus.check "Parcel.addWeight { weight := 0, express := false } 4" (Parcel.addWeight { weight := 0, express := false } 4) { weight := 4, express := false }
#eval Studylus.check "Parcel.addWeight { weight := 7, express := false } 1" (Parcel.addWeight { weight := 7, express := false } 1) { weight := 8, express := false }
