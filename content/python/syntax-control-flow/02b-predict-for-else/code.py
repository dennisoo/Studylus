for nums in ([2, 4], [2, 5, 6]):
    for n in nums:
        if n % 2 != 0:
            print("found odd")
            break
    else:
        print("all even")
