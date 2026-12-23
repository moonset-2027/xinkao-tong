limits = [20, 40, 60, 80, 100]
for n in limits:
    s = 0
    for i in range(1, n + 1):
        s += i
    print("1~%d的和是：%d" % (n, s))
