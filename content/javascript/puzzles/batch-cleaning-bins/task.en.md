Given waiting jobs and cleaning kits in arrival order, `cleaningVisits(jobs, kits)` returns the job number served by each kit, or −1 for an unused kit.

- Jobs are numbered from zero in their original order. Each kit serves the earliest remaining job whose required tools it contains. The served job leaves; skipped jobs keep their places.
- A number from 0 to 15 describes a set of tools: the four tools have values 1, 2, 4 and 8. Add the values of the tools present. A zero job needs no tools.
- Both lists have at most 200 entries. No kits means no results.

The code below gives wrong results for some inputs. Find the bug and fix it.
