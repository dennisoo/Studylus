inductive Op where
  | read
  | write (k : Nat)
  | lock (name : String)
  | unlock (name : String)
  deriving Repr, BEq

structure World where
  shared : Nat
  taken : List String
  deriving Repr, BEq

structure Thread where
  own : Nat
  todo : List Op
  deriving Repr, BEq

inductive Ending where
  | value (n : Nat)
  | deadlock
  deriving Repr, BEq

def stepThread (world : World) (thread : Thread) : Option (World × Thread) :=
  match thread.todo with
  | [] => none
  | .read :: rest => some (world, { own := world.shared, todo := rest })
  | .write k :: rest =>
    some ({ world with shared := thread.own + k }, { thread with todo := rest })
  | .lock name :: rest =>
    if world.taken.contains name then none
    else some ({ world with taken := name :: world.taken }, { thread with todo := rest })
  | .unlock name :: rest =>
    some ({ world with taken := world.taken.filter (fun t => t != name) }, { thread with todo := rest })

def moves (world : World) : List Thread -> List (World × List Thread)
  | [] => []
  | thread :: rest =>
    let mine :=
      match stepThread world thread with
      | some (world2, thread2) => [(world2, thread2 :: rest)]
      | none => []
    mine ++ (moves world rest).map (fun (world2, rest2) => (world2, thread :: rest2))

def endings : Nat -> World -> List Thread -> List Ending
  | fuel, world, threads =>
    if threads.all (fun thread => thread.todo.isEmpty) then [.value world.shared]
    else
      match fuel with
      | 0 => []
      | fuel + 1 =>
        match moves world threads with
        | [] => [.deadlock]
        | next => (next.flatMap (fun (world2, threads2) => endings fuel world2 threads2)).eraseDups

def explore (start : Nat) (programs : List (List Op)) : List Ending :=
  let steps := (programs.map List.length).sum
  endings steps { shared := start, taken := [] } (programs.map (fun todo => { own := 0, todo := todo }))
