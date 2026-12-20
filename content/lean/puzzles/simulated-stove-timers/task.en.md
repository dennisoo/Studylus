`timerBell left right steps` gets two remaining timer amounts and a list of steps. Return the first bell as a step number and a label, or `none`.

- Number steps from 1. Each pair subtracts its first amount from the left timer and its second from the right, stopping each at zero.
- A timer rings only on a change from positive to zero. A timer starting at zero is silent.
- Changes within one step happen together. Use "left", "right", or "both". With no bell, including no steps, return `none`.
