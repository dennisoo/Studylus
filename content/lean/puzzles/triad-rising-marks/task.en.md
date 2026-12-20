`doubleSteps marks` takes signed marks in order and returns selected middle marks.

For each three consecutive marks, the step from the first to the second must be nonzero. The step from the second to the third must equal twice that first step, with the same sign. Return the middle mark of every matching triple in its original order, keeping repeats. Triples may overlap. Fewer than three marks give an empty list.
