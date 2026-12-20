Write `editRibbon ribbon edits`. The ribbon is a list of labels. The edits run from left to right:

- `.keep n` moves the next `n` original labels to the output.
- `.discard n` skips the next `n` original labels.
- `.insert label` adds exactly this label to the output. It uses up no original label, and later edits cannot keep or discard an inserted label.

If fewer than `n` original labels are left for a `.keep n` or `.discard n`, the result of the whole edit is `none`. A count of zero is always allowed.

When the edits end, add all unused original labels to the output. Return the complete output inside `some`. Empty strings and repeated labels are ordinary labels.
