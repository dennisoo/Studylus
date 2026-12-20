`chapterDial start events` gets the current chapter and a list of commands. Return the final chapter and number of failed commands.

- Start unlocked, with no draft. A numbered command (`.inl`) drafts that chapter (even the current one), replacing any draft. It fails instead if locked.
- A true command (`.inr true`) switches between locked and unlocked and discards any draft. It never fails.
- A false command commits the draft and clears it. It fails when no draft exists. Failures change nothing except the failure count.
- Apply all commands in order. With none, return the starting chapter and zero failures.

The code below gives wrong results for some inputs. Find the bug and fix it.
