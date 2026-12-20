`sharedOpens(limit, first, second)` counts ticks 0 through limit-1 when both shutters are open but exactly one was closed at the preceding tick. Use the repeating schedules at tick -1 too. Each shutter [period,start,width] is open for width consecutive positions of its period, beginning at start and wrapping if needed. A width of zero is always closed; a width equal to period is always open. Periods are 1–500; starts are 0 through period-1; widths are 0 through period. Limit is an integer 0–1,000,000,000.

The code below gives wrong results for some inputs. Find the bug and fix it.
