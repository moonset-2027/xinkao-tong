pairs = [(12, 18), (24, 36), (15, 25), (7, 13), (48, 18)]
for a, b in pairs:
    x, y = a, b
    while y:
        x, y = y, x % y
    g = x
    l = a * b // g
    print(f"{a}和{b}：最大公约数{g}，最小公倍数{l}")
