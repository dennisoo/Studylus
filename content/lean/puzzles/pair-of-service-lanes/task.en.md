`laneFinish work rest jobs` gets a schedule and two durations per job. Return the time when the last job finishes at B.

- Both stations work for `work` seconds, pause for `rest` seconds and repeat, starting at time zero. `work` is positive.
- Each job uses A then B. Both stations process jobs in list order, starting as soon as the job and station are free. They may handle different jobs together.
- Pauses freeze both stations. Finishing exactly before a pause avoids that pause. Zero durations need no time. An empty job list returns zero. Durations may reach one billion.
