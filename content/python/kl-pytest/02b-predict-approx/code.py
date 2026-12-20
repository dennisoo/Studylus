import pytest

total = 0.1 + 0.2
print(total == 0.3)
print(total == pytest.approx(0.3))
print(3.15 == pytest.approx(3.14))
print([total, 1.0] == pytest.approx([0.3, 1.0]))
