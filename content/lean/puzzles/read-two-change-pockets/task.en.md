`changePockets total reserve` returns how many five-unit and two-unit pieces are paid out, in that order. First set `reserve` units aside; if there is not enough, return `none`. Pay out the rest using as many five-unit pieces as possible, then as many two-unit pieces as possible. Return `none` if a unit remains unpaid. Do not retry with fewer five-unit pieces. Both inputs are at most 10,000.

The code below gives wrong results for some inputs. Find the bug and fix it.
