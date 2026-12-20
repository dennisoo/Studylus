`turn(pins, base)` takes two circular strips and returns how many offsets give every pin two different contact states.

- The strips are equally long, with 0 to 120 cells. Both use only x and dot. An x on the first strip is a pin; its dots make no demands.
- At offset d, pin i reads cells i+d and i+d+1 on the base, wrapping around. One cell must show x and the other a dot.
- Test offsets from zero through length minus one. Count offsets separately even if the strips look identical. Empty strips have no offsets.
