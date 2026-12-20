Use `applyPanelPatches board patches` to update a ragged panel. Each patch gives priority, zero-based row, column and new label. Apply smaller priorities first, preserving input order on ties. A patch applies only if the target and its immediate left neighbor both exist, both have present labels, and their current labels differ. An applied patch changes only the target. Rejected patches do nothing. Column zero has no left neighbor.

The code below gives wrong results for some inputs. Find the bug and fix it.
