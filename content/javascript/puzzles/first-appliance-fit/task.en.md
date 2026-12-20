`ventSlot(parts, slot)` takes a list of parts and a cabinet opening. Return the first part's zero-based index that fits, or -1 if none fits.

- Dimensions are [width, depth, height], all integers from 1 to 100. There are at most 100 parts.
- A part stands upright. You may exchange its width and depth by turning it.
- Leave at least one unused unit across the cabinet's width for air. Depth and height may fit exactly.
- The list may be empty. Test duplicate parts in list order.
