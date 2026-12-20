`seamWalk fields` returns the largest number of consecutive fields that can be joined. A seam between adjacent fields is allowed if the last character of the left field equals the first character of the right field. Two neighboring seams in a join must use different characters. An empty field cannot form a seam. A single field counts as one; no fields gives zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
