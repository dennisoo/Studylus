def colorSwap (red blue scale : Nat) : Option Nat :=
  let need := (scale+1)*red*blue
  let gain := scale*(red+blue)
  let amount := (need+gain-1)/gain
  if amount ≤ min red blue then some amount else none
