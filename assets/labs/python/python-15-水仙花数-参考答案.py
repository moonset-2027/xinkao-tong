print("所有水仙花数:")
for x in range(100, 1000):
    b = x // 100
    s = (x // 10) % 10
    g = x % 10
    if x == b ** 3 + s ** 3 + g ** 3:
        print(x)
