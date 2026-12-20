`promoteVotes votes` returns the indices of yes votes that have an earlier yes vote since the latest abstention. `some true` means yes, `some false` means no, and `none` means abstention. A no vote does not erase earlier yes votes. If no abstention has occurred, consider all earlier votes. Return indices in increasing order, starting at zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
