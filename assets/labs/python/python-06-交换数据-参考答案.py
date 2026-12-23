pairs = [(3, 8), (9, 2), (5, 5), (12, 4), (1, 7)]
for a, b in pairs:
    if a < b:
        a, b = b, a
    print("大数是", a, "小数是", b)
