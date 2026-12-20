A bank has accounts, a fee, errors and a **journal** of everything that was tried. The stack has four layers, and it is already in the starter:

```lean
abbrev Accounts := List (String × Nat)

abbrev Bank := ReaderT Nat (StateT Accounts (ExceptT String (StateM (List String))))
```

The settings are the fee for one transfer. The outer state has the accounts. The inner state is the journal, a list of lines. Think about what a failed step does to the accounts and to the journal: one of the two states is inside the `Except`, the other one is outside.

**Step 1.** `journal line` adds the line at the end of the journal. `get` and `modify` reach the accounts. `modifyThe (List String)` reaches the journal.

**Step 2.** `balance name` gives the balance of an account. It fails with `"no account bob"` (with the name) if there is none. `setBalance name amount` gives the account with this name a new balance. The order of the accounts stays the same. (`setBalance` is only used for names that exist. Each name is there once.)

**Step 3.** `transfer source target amount` does this, in this order:

1. It writes the line `"ada -> bob: 30"` into the journal (with the names and the amount).
2. It takes the amount **plus the fee** from `source`. If the balance is too small for both, it fails with `"ada has only 20"` (with the name and the balance).
3. It adds the amount, without the fee, to `target`.

`source` and `target` can be the same account. Then only the fee is gone.

**Step 4.** `transferAll orders` runs all transfers from the front and gives the number of those that worked. A transfer that fails changes **no** account. Its error is written into the journal as `"failed: "` and the text of the error, and then the next transfer follows.

**Step 5.** `runBank fee accounts job` runs a job with an empty journal. The result is a pair: first the error, or the result with the final accounts, and then the journal.
