class Feed (s : Type) (α : outParam Type) where
  next? : s -> Option (α × s)

structure Countdown where
  left : Nat

instance : Feed Countdown Nat where
  next? c :=
    match c.left with
    | 0 => none
    | n + 1 => some (n + 1, Countdown.mk n)

instance {α : Type} : Feed (List α) α where
  next?
    | [] => none
    | x :: rest => some (x, rest)

def take {s α : Type} [Feed s α] : Nat -> s -> List α
  | 0, _ => []
  | n + 1, src =>
    match Feed.next? src with
    | none => []
    | some (x, rest) => x :: take n rest

#eval take 3 (Countdown.mk 10)
#eval take 2 ["a", "b", "c"]
