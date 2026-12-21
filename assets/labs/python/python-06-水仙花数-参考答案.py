flowers = []
for n in range(100, 1000):
    a = n // 100
    b = n // 10 % 10
    c = n % 10
    if a ** 3 + b ** 3 + c ** 3 == n:
        flowers.append(n)

for x in flowers:
    print(x)
print(f"水仙花数个数：{len(flowers)}")
