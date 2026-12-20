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

structure Mapped (s : Type) (α β : Type) where
  src : s
  f : α -> β

instance {s α β : Type} [Feed s α] : Feed (Mapped s α β) β where
  next? m :=
    match Feed.next? m.src with
    | none => none
    | some (x, rest) => some (m.f x, { m with src := rest })

def take {s α : Type} [Feed s α] : Nat -> s -> List α
  | 0, _ => []
  | n + 1, src =>
    match Feed.next? src with
    | none => []
    | some (x, rest) => x :: take n rest

#eval take 2 (Countdown.mk 5)
#eval take 5 (Countdown.mk 2)
#eval take 0 [1, 2, 3]
#eval take 3 (Mapped.mk (Countdown.mk 3) (fun (n : Nat) => 10 - n))
#eval take 4 (Mapped.mk [1, 2] (fun (n : Nat) => n == 2))
