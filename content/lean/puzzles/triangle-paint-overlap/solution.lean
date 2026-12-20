def stripeArea (side period ink : Nat) : Nat :=
  let blocks := side / period
  let tail := side % period
  let tip := min tail ink
  let stairs (n : Nat) := n * (n-1) / 2
  let full := blocks * ink * side - ink * period * stairs blocks - blocks * stairs ink
  full + tip * tail - stairs tip
