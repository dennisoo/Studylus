def ticketLog (capacity : Nat) (events : List (Option Nat)) : List Nat :=
  let rec takeEvent : List Nat -> Nat -> Nat -> List (Option Nat) -> List Nat
    | _, _, _, [] => []
    | queue, room, ticket, some n :: rest =>
      if n <= room then ticket :: takeEvent (queue ++ [n]) (room - n) (ticket + 1) rest
      else 0 :: takeEvent queue room ticket rest
    | queue, room, ticket, none :: rest =>
      0 :: takeEvent (queue.drop 1) (room + queue.head?.getD 0) ticket rest
  takeEvent [] capacity 1 events
