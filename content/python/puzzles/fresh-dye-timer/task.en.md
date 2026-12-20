`samples(log)` gets a string of actions, one per minute. Return how many dye samples are accepted.

- `D` starts a fresh batch and replaces any previous batch. `.` means wait. `P` tries to take a sample.
- A batch accepts just one sample, taken exactly two or three minutes after it started. An early attempt does not spoil it.
- Without a batch, or with an empty log, no sample is accepted.
