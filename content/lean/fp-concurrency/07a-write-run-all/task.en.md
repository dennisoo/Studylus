A job is an action of type `IO α`. Write some helpers that run a list of jobs **side by side**.

**Step 1.** `startAll jobs` starts every job in its own task and gives the list of tasks, without waiting for any of them. The jobs here mostly wait, some of them even for each other. So give each one its own thread: `IO.asTask job .dedicated`.

**Step 2.** `waitAll tasks` waits for all tasks and gives their results in the order of the list. It never fails: the errors stay inside the `Except` values.

**Step 3.** `runAll jobs` runs all jobs side by side and gives the list of their values, in the order of the jobs. If jobs fail, `runAll` fails with the error of the **first** failed job in the list. But before it fails, it waits until **all** jobs are done.

**Step 4.** `runWorking jobs` runs all jobs side by side and never fails. The result is a pair: the values of the jobs that worked, in order, and the number of the jobs that failed.

In the tests there are two jobs that wait for each other. They give `true` only if both are at work at the same time. If they run one after the other, they give up after some seconds and the result is `false`.

`outcome act` in the tests runs an action and turns its result into a value: `.ok` with the result, or `.error` with the error text.
