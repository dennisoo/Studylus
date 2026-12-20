Give `fabricBand width bands` a required length and candidate bands. Return the first zero-based index of a valid band.

- A band is a list of stitches starting with an empty hook. A `true` stitch toggles the hook. A `false` stitch requires a full hook and empties it. An illegal stitch ruins that band.
- A valid band has exactly `width` stitches and finishes with a full hook.
- Try bands independently, in order, even when repeated. Return `none` if none works. An empty band never works.

The code below gives wrong results for some inputs. Find the bug and fix it.
