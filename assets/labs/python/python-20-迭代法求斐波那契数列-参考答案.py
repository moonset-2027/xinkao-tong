nums = [1, 2, 3, 5, 8]
for n in nums:
    f1 = f2 = 1
    for i in range(3, n + 1):
        f1, f2 = f2, f1 + f2
    print("第", n, "个数是", f2)
