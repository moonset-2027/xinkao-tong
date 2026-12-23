nums = [6, 12, 28, 496, 9]
for x in nums:
    s = 0
    for j in range(1, x):
        if x % j == 0:
            s += j
    if x == s:
        print("Yes!")
    else:
        print("No!")
