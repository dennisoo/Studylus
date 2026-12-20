`invoice_total(usages)` takes nonnegative usage counts for several invoice lines. The base charge is two per unit on every line. For each line, add a surcharge of one for every unit after its fourth unit, then cap the combined surcharge for the whole invoice at three. The base charge has no cap. Return the full charge. An empty invoice costs zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
