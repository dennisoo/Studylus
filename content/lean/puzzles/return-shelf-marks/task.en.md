`shelfReturn start events` gets a starting shelf and visits. Return the final shelf.

- A numbered event saves the current shelf and takes you to the given shelf. It replaces any older saved shelf, even for a visit to the current shelf.
- A missing event returns to the saved shelf and uses it up. If none is saved, stay where you are.
- Begin without a saved shelf. Process events in order. With no events return the starting shelf.

The code below gives wrong results for some inputs. Find the bug and fix it.
