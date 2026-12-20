## One owner

The last lesson had shared data and tools to protect it. There is another way: **do not share**. Every value that changes belongs to exactly one task. If others want something from it, they send a message.

Think of an office. Either everybody writes in the same book, and you need rules for who may have it. Or one person has the book, and the others put notes into a tray. The second way needs no lock.

The tray is a **channel**. It is a queue that is safe to use from several tasks:

- `Std.Channel.new` makes a new one.
- `channel.send value` puts a value in.
- `channel.recv` takes the oldest value out.

```lean
import Std.Sync.Channel

def letters : IO Unit := do
  let channel <- Std.Channel.new
  let _ <- channel.send "first"
  let _ <- channel.send "second"
  let a <- IO.wait (<- channel.recv)
  let b <- IO.wait (<- channel.recv)
  IO.println s!"{a}, {b}"

#eval letters
```

Output:

```text
first, second
```

Why `IO.wait` **and** `<-` for `recv`? The channel may be empty. So `recv` does not give a value, it gives a **task** that will have the value as soon as there is one. `<- channel.recv` gets that task, and `IO.wait` waits for it. If nobody ever sends anything, it waits for ever. (`send` gives a task as well, because a channel can have a size limit, and then the sender may have to wait. Our channels have no limit, so we do not need to look at it.)

## A producer and a consumer

One task makes values, the other one uses them. They run at the same time, and the channel connects them. But how does the consumer know that there is nothing more to come? We have to say it, so the messages get a type of their own:

```lean
import Std.Sync.Channel

inductive Message where
  | value (n : Nat)
  | done
  deriving Inhabited

def producer (channel : Std.Channel Message) (limit : Nat) : IO Unit := do
  for n in [1:limit + 1] do
    let _ <- channel.send (.value (n * n))
  let _ <- channel.send .done

partial def consumer (channel : Std.Channel Message) (sum : Nat) : IO Nat := do
  match (<- IO.wait (<- channel.recv)) with
  | .value n => consumer channel (sum + n)
  | .done => return sum

def squares : IO Unit := do
  let channel <- Std.Channel.new
  let task <- IO.asTask (producer channel 4) .dedicated
  let sum <- consumer channel 0
  IO.ofExcept (<- IO.wait task)
  IO.println s!"1 + 4 + 9 + 16 = {sum}"

#eval squares
```

Output:

```text
1 + 4 + 9 + 16 = 30
```

```figure
{"type":"cells","alt":"Two tasks and the channel between them at one moment. The producer has sent the messages 1, 4, 9 and 16. The consumer has already taken 1 and 4. In the channel are 9, the oldest, and 16, the newest.","rows":[{"label":"taken by the consumer","items":[1,4],"dim":[0,1]},{"label":"in the channel","items":[9,16,"done"],"on":[0],"above":["oldest","",""]}],"caption":"One possible moment. The next `recv` gives 9. The consumer owns the sum, so no other task can disturb it."}
```

The sum is an ordinary argument, an accumulator. It belongs to the consumer alone. `consumer` is `partial`, because Lean cannot know whether `.done` will ever arrive. (`deriving Inhabited` says that the type has at least one value. `recv` asks for that.)

## Several senders

Many tasks can send into the same channel. Messages from **one** sender leave the queue in the order they were sent. If several tasks receive them, they may finish processing them in a different order. Messages of different senders are mixed in some order, and you must not rely on it:

```text
sender 1:   a1  a2
sender 2:   b1  b2

possible:   a1 a2 b1 b2       a1 b1 a2 b2       b1 a1 b2 a2
impossible: a2 a1 b1 b2
```

If the result should not depend on the mix, choose messages and a calculation for which the order is not important. A sum is fine. For a list of results, send the position along with each result, and put them in order at the end.

## Which tool when?

| situation | tool |
|---|---|
| separate calculations | pure tasks, `Task.spawn` |
| actions that each give one result | `IO.asTask` and `IO.wait` |
| one small shared value, such as a counter | `IO.mkRef` with `modify` or `modifyGet` |
| several steps on shared data that belong together | `Std.Mutex` |
| a stream of values from some tasks to others | `Std.Channel` |

Go through the table from the top, and take the first row that fits. The further down you get, the more you have to think about orders.

## Misconceptions

- **"`recv` gives the value."** It gives a task for the value. Wait for it.
- **"With channels there are no more bugs of timing."** There are no lost updates. But two tasks that each wait for a message from the other are in a deadlock as well.
- **"The consumer notices when the producer is finished."** Only if somebody tells it.

## What to take away

- A channel is a safe queue between tasks. `send` puts in, `recv` gives a task with the oldest value.
- Give each changing value one owner and send messages to it.
- The end has to be a message, too.
- The queue preserves the order of each sender's messages. Messages from different senders can mix.
