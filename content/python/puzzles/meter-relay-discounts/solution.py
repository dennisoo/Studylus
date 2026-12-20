def count_discount_days(days, first_period, second_period):
    from math import lcm

    period = lcm(first_period, second_period, 5)
    cycles, tail = divmod(days, period)
    required = max(first_period, second_period) - 1
    return sum(cycles + (i < tail) for i in range(period)
               if i % 5 < 2 and i % first_period + (i + 1) % second_period >= required)
