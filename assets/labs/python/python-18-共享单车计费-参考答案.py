minutes = [20, 30, 50, 61, 90]
for m in minutes:
    if m <= 30:
        fee = 1.5
    else:
        extra = (m - 30 + 29) // 30
        fee = 1.5 + extra
    print(f"{m}分钟：{fee:.1f}元")
