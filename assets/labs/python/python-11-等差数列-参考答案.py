a1 = 3
d = 4
n = 20
print(f"第10项：{a1 + 9 * d}")
print(f"第20项：{a1 + 19 * d}")
print(f"前20项和：{n * (a1 + (a1 + (n - 1) * d)) // 2}")
print(f"首项：{a1}")
print(f"公差：{d}")
