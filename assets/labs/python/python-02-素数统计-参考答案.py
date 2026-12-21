# 参考答案 · Python 操作题（二）· 素数统计
primes = []

for n in range(100, 201):
    is_prime = True
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            is_prime = False
            break
    if is_prime:
        primes.append(n)

for p in primes:
    print(p)
print(f"素数个数：{len(primes)}")
