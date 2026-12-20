`stairInk(first, last, width, gate)` gets the first and last labels of a scoring run, a row width, and a gate column. Return the total score.
- Labels start at zero and increase by one across each row, then continue on the next row. Each row has width labels. Rows and columns start at zero.
- A label scores its row number if its column is at least gate; all other labels score zero.
- Include both endpoints. A backward range scores zero. The endpoints are at most one hundred million. Width is from 1 to 1000; gate ranges from zero to width inclusive. All inputs are integers.
