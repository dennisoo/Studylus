A university has a **catalogue**: a list of courses. A `Course` has a `name`, a number of `credits`, and `requires`, the names of the courses that have to be done **before** it. A **plan** is a list of course names in the order in which a student takes them.

Every function returns `Except String ...`. When something is wrong, the result is `.error` with the text **exactly** as given below. The functions are built on each other: use the earlier ones in the later ones.

The tests use this catalogue, called `cat`. The order of the `requires` list matters.

| name | credits | requires |
|---|---|---|
| `"intro"` | 5 | none |
| `"algebra"` | 6 | none |
| `"logic"` | 4 | `["intro"]` |
| `"types"` | 6 | `["logic", "algebra"]` |
| `"compilers"` | 8 | `["types", "intro"]` |

**Step 1.** `findCourse cat name` gives the **first** course of the catalogue with this name. If there is none, the error is `"unknown course " ++ name`, for example `"unknown course magic"`.

**Step 2.** `noDuplicates plan` checks that no name stands twice in the plan. Go through the plan from the front. The first name that already stood **earlier** is the one in the error, `"<name> appears twice"`. For `["a", "b", "b", "a"]` that is `"b appears twice"`. Without a duplicate the result is `.ok ()`.

**Step 3.** `checkOrder cat plan` goes through the plan from the front. For each name:

- It looks the course up in the catalogue. If it is unknown, the error is the one from step 1, and the check stops.
- Then it looks at the `requires` of the course, in the order they are listed. The first required name that does **not** stand earlier in the plan gives the error `"<name> needs <required> first"`. The required name does not have to be in the catalogue, only in the plan.

When all courses pass, the result is `.ok ()`. A name counts as "earlier" if it stands anywhere before this position in the plan.

**Step 4.** `totalCredits cat plan limit` adds the credits of all courses of the plan. A name twice counts twice. If a name is unknown, the error is the one from step 1 for the **first** unknown name of the plan, whatever the sum is. Only when all courses are found, the sum is compared: if it is **more than** `limit`, the error is `"<sum> credits is over the limit of <limit>"`. Otherwise the result is `.ok sum`.

**Step 5.** `validatePlan cat plan limit` runs the checks in this order: `noDuplicates`, then `checkOrder`, then `totalCredits`. The first error is the result. If all pass, the result is the total number of credits.

For example, `validatePlan cat ["intro", "logic", "algebra", "types"] 30` is `.ok 21`, and `validatePlan cat ["logic", "logic"] 100` is `.error "logic appears twice"`, because the duplicates are checked first.
