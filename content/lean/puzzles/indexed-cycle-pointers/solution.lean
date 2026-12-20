def startModes (count : Nat) (events : List (Nat × Option Nat)) : List Nat :=
  let allowed := events.foldr (fun event (good : Array Bool) =>
    let (source, target) := event
    let value := match target with
      | none => false
      | some dest => good.getD dest false
    good.setIfInBounds source value) (Array.replicate count true)
  (List.range count).filter (fun k => allowed.getD k false)
