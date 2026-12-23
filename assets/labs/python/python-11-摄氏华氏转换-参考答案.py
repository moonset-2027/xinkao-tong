cases = [("cf", 37), ("cf", 100), ("cf", 0), ("fc", 98.6), ("fc", 32)]
for action, data in cases:
    if action == "cf":
        print(round(data * 1.8 + 32, 1))
    else:
        print(round((data - 32) / 1.8, 1))
