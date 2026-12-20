You have a function that is hard to read but fast, and you want to be sure it is right. One good way: write a **simple version** that is obviously correct (it may be slow), and check that both give the same answer. The simple version is called a **model**.

Here the question is: `n` people are in a room and every two of them shake hands exactly once. How many handshakes are there? The fast answer is a formula, `n * (n - 1) / 2`. You write the model and the test.

**Step 1.** `handshakesSlow n` counts one person after the other. Nobody (`0` people) means `0` handshakes. When one more person enters a room with `k` people, they shake hands with each of these `k` people, and no other handshake is new. So `handshakesSlow (k + 1)` is `handshakesSlow k + k`. Write this as a recursive function.

**Step 2.** `agrees f n` is `true` if `f n` is the same number as `handshakesSlow n`, and `false` otherwise. Here `f : Nat -> Nat` is the function that is tested.

**Step 3.** `agreesUpTo f n` is `true` if `agrees f k` is `true` for **every** number `k` from `0` to `n`, both included. For `n = 0` it checks only `0`. A formula that is wrong at one single number must be caught as long as `n` reaches that number. These library functions help: `List.range m` is the list `[0, 1, ..., m - 1]`, and `xs.all p` is `true` if `p x` is `true` for every `x` in the list `xs` (and for the empty list).

For example `handshakesSlow 5` is `10`, and `agrees (fun n => n * n / 2) 4` is `false`, because the formula gives `8`, but there are `6` handshakes with `4` people.
