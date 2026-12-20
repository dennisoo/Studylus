After cross-validation, every setting has a list of validation scores, one per fold. Write `best_setting(scores)`.

`scores` is a dict. Each key is a setting, for example the `max_depth` of a tree, as a whole number. Each value is a non-empty list of whole-number scores (accuracy in percent). All lists have the same length.

Return the setting with the highest **average** score. If several settings have the same highest average, return the **smallest** of them: the simpler model is preferred when it is not worse. Do not change `scores`, and do not use any library.

Example: `{5: [80, 80], 3: [80, 80], 7: [70, 90]}` has the average 80 for all three settings, so the answer is 3.
