nums = [12321, 12345, 1002, 505]
count = 0
for n in nums:
    rev = int(str(n)[::-1])
    ok = n == rev
    if ok:
        count += 1
    print(f"{n}→{rev}，{'是' if ok else '不是'}回文数")
print(f"回文数个数：{count}")
