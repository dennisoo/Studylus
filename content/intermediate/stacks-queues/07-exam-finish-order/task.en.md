A printer shares its time between several jobs. Write `finish_order(jobs, limit)`. `jobs` is a list of `[name, pages]` lists in the order they arrived. `pages` and `limit` are integers of at least 1.

The printer takes the job at the front and prints up to `limit` of its pages. If pages are left, the job goes to the back of the line with the remaining pages. Otherwise it is finished. This goes on until no job is left.

Return the names in the order in which the jobs finish.
