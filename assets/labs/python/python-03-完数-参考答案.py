perfect = []
for n in range(1, 1001):
    s = 0
    for i in range(1, n):
        if n % i == 0:
            s += i
    if s == n:
        perfect.append(n)

for x in perfect:
    print(x)
print(f"完数个数：{len(perfect)}")
print(f"最大完数：{max(perfect)}")
