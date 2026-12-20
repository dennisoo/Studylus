def rowExtremes (seed : Int) (readings : List Int) : Int × Int :=
  readings.foldl (fun (bounds : Int × Int) x =>
    (min bounds.1 x, max bounds.2 x)) (seed, seed)
