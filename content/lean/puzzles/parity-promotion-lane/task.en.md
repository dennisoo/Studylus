`promotedLane cards` returns labels after moving all marked cards to the front. First keep the original relative order in both the marked and unmarked groups. Then reverse the marked cards from even original indices, placing them back only into those marked positions. Marked cards from odd original indices stay in their same positions within the marked group. Original indices start at zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
