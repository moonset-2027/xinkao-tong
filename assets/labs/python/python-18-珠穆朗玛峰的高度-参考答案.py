targets = [10, 1000, 100000, 1000000, 8844430]
for limit in targets:
    h = 0.08
    count = 0
    while h <= limit:
        count = count + 1
        h = h * 2
    print("至少对折", count, "次")
