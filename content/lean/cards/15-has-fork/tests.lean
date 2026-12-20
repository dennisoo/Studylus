#eval Studylus.check "hasFork (.node (.node .empty .empty) (.node .empty .empty))" (hasFork (.node (.node .empty .empty) (.node .empty .empty))) true
#eval Studylus.check "hasFork (.node .empty .empty)" (hasFork (.node .empty .empty)) false
#eval Studylus.check "hasFork .empty" (hasFork .empty) false
#eval Studylus.check "hasFork (.node (.node .empty .empty) .empty)" (hasFork (.node (.node .empty .empty) .empty)) false
#eval Studylus.check "hasFork (.node .empty (.node (.node .empty .empty) .empty))" (hasFork (.node .empty (.node (.node .empty .empty) .empty))) false
#eval Studylus.check "hasFork (.node (.node (.node .empty .empty) (.node .empty .empty)) .empty)" (hasFork (.node (.node (.node .empty .empty) (.node .empty .empty)) .empty)) true
#eval Studylus.check "hasFork (.node .empty (.node (.node .empty .empty) (.node .empty .empty)))" (hasFork (.node .empty (.node (.node .empty .empty) (.node .empty .empty)))) true
