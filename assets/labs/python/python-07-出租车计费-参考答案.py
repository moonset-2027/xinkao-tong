distances = [2, 3, 5, 8, 12]
for km in distances:
    if km <= 3:
        fee = 10
    else:
        fee = 10 + (km - 3) * 2.5
    print(f"{km}公里：{fee:.1f}元")
