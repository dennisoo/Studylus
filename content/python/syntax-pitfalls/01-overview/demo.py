nums = [3, 1, 2]
new_sorted = sorted(nums)
inplace_ret = nums.sort()
grid = [[0] * 2 for _ in range(2)]
print(new_sorted, inplace_ret, nums, grid)
