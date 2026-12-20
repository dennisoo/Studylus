`cheapest_coupon_route(routes)` takes directed routes as a flat list of groups of four: origin, destination, cost, color. Travel from site 0 to site 2. At most once, reduce an edge's cost by two, but not below zero, if the previous edge used a different color. No coupon is allowed on the first edge. Return the lowest cost, or -1 if no route exists. Sites are numbered 0 to 50, costs are 0 to 10, and colors are 0 or 1. Repeated edges and visits are allowed.

The code below gives wrong results for some inputs. Find the bug and fix it.
