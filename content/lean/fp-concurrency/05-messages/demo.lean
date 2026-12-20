import Std.Sync.Channel

def sendAll (channel : Std.Channel Nat) (values : List Nat) : IO Unit := do
  for value in values do
    let _ <- channel.send value

def takeSum (channel : Std.Channel Nat) (count : Nat) : IO Nat := do
  let mut sum := 0
  for _ in [0:count] do
    let value <- IO.wait (<- channel.recv)
    sum := sum + value
  return sum

def demo : IO Unit := do
  let channel <- Std.Channel.new
  let sender <- IO.asTask (sendAll channel [1, 2, 3]) .dedicated
  let sum <- takeSum channel 3
  IO.ofExcept (<- IO.wait sender)
  IO.println s!"sum {sum}"

#eval demo
