def markedRuns (slots : List String) (mark runs : Nat) : Nat := Id.run do
  if mark >= slots.length || runs > slots.length then return 0
  let levels := List.range (runs + 1)
  let mut totals : Array (Nat × Nat) := (levels.map fun k => (if k == 0 then 1 else 0, 0)).toArray
  for (slot, i) in slots.zipIdx do
    let letters := slot.toList.eraseDups.filter fun c =>
      if i < mark then c != '#' else i != mark || c == '#'
    let vowels := (letters.filter (fun c => "aeiou".toList.contains c)).length
    let others := letters.length - vowels
    for k in levels.reverse do
      let (off, onRun) := totals[k]!
      let starts := if k == 0 then 0 else totals[k-1]!.1
      totals := totals.set! k (others * (off + onRun), vowels * (onRun + starts))
  let (a, b) := totals[runs]!
  return a + b
