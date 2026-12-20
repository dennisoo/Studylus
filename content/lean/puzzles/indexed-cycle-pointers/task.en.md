`startModes count events` gets the number of pointer modes and a sequence of instructions or observations. Return every possible initial mode in increasing order.

- Modes are numbered from zero to one below `count`. All mode numbers in the events are valid.
- With a destination, an event moves a pointer from its named source to the destination; all other pointers stay put.
- Without a destination, the observation says the pointer is not at that source at this moment.
- Test events in order, including repeats. With no events every mode works. No matching mode gives an empty list. There can be 50,000 modes and 50,000 events.
