distances = [2.4, 3, 10, 15, 8]
for w in distances:
    if w <= 3:
        s = 8
    elif w <= 10:
        s = 8 + (w - 3) * 1.8
    else:
        s = 8 + 7 * 1.8 + (w - 10) * 2.4
    print("%.1f" % s)
