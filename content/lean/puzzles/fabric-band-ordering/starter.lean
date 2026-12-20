def fabricBand (width : Nat) (bands : List (List Bool)) : Option Nat :=
  let stitchHook := fun (full stitch : Bool) =>
    if stitch then some (!full) else if full then some false else none
  let step := fun (hook : Option Bool) (stitch : Bool) =>
    stitchHook (hook.getD false) stitch
  bands.findIdx? fun band =>
    band.length == width && band.foldl step (some false) == some true
