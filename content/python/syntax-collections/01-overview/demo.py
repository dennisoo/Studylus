nums = [10, 20, 30, 40]
middle = nums[1:-1]
copy_nums = nums.copy()
copy_nums.append(50)
by_square = {n: n * n for n in middle}
print(middle, nums, by_square)
