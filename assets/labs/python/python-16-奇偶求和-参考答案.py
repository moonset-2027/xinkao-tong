groups = [[2, 1, 5, 3, 6], [1, 2, 3, 4], [7], [0, 2, 4], [5, 5, 5]]
for group in groups:
    even = 0
    odd = 0
    for a in group:
        if a % 2 == 0:
            even += a
        else:
            odd += a
    print("偶数和为：", even, "奇数和为：", odd)
