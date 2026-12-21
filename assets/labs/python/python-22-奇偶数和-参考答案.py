odd_sum = even_sum = odd_count = even_count = 0
for i in range(1, 101):
    if i % 2 == 0:
        even_sum += i
        even_count += 1
    else:
        odd_sum += i
        odd_count += 1
print(f"奇数和：{odd_sum}")
print(f"偶数和：{even_sum}")
print(f"奇数个数：{odd_count}")
print(f"偶数个数：{even_count}")
print(f"总和：{odd_sum + even_sum}")
