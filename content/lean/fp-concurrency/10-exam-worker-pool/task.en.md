There are many jobs, but only a few of them may run at the same time, for example because a server allows only three connections. The usual solution is a **pool**: a few workers share one queue of jobs. Each worker takes the next job, runs it, and takes the next one, until the queue is empty.

**Step 1.** `takeNext queue` takes the first item out of a list in a reference and gives it. If the list is empty, the result is `none`. Several workers call it at the same time, so no item may be given to two of them. Do it in one atomic step.

**Step 2.** `attempt job` runs a job and never fails. The result is `.ok` with its value, or `.error` with the text of the error (`toString e`).

**Step 3.** `worker queue results` is the work of one worker. As long as `takeNext` gives a job, it runs the job with `attempt` and stores the result in `results`, together with the number of the job. The queue has pairs of a number and a job. The order in `results` is not important. This function may be `partial`.

**Step 4.** `runPool workers jobs` runs all jobs with that many workers, and waits until all of them are done. Use a thread of its own for each worker (`.dedicated`). The result is the list of the results **in the order of the jobs**, whichever job was finished first. With `0` workers nothing would ever happen, so use one worker in that case.

An error in a job must not stop its worker, or the jobs behind it are never run.

These list functions may help:

- `List.range n` lists the numbers from `0` up to but excluding `n`.
- `xs.zip ys` pairs items at the same position until either list ends.
- `pairs.lookup k` returns `some v` for the first pair `(k, v)`, or `none` if there is no match.
- `xs.filterMap f` applies `f` to each item, skips `none` and keeps the values from `some` in order.

`outcome act` in the tests runs an action and turns its result into a value. The tests measure how many jobs run at the same time.
