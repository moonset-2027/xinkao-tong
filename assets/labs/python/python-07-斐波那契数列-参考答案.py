fib = [1, 1]
for i in range(2, 10):
    fib.append(fib[i - 1] + fib[i - 2])

print(f"第10项：{fib[-1]}")
print(f"前10项和：{sum(fib)}")
print(f"偶数个数：{sum(1 for x in fib if x % 2 == 0)}")
print(f"最大项：{max(fib)}")
print("前10项：" + " ".join(map(str, fib)))
