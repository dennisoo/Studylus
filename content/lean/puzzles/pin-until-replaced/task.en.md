Use `notePins events` to return the results of reading a note. Initially channel zero is selected and no channel has a note. Every pair gives an event code and a number. Code 0 selects that numbered channel. Code 1 pins that number as the current channel’s note, replacing any previous note there. Code 2 clears just the current channel. Code 3 reads just the current channel, returning `none` if it has no note. Codes 2 and 3 ignore the number. Other codes do nothing.

The code below gives wrong results for some inputs. Find the bug and fix it.
