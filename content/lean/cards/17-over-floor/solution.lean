def overFloor (floor : Int) (readings : List Int) : List Int :=
  readings.filter (fun x => decide (floor < x))
