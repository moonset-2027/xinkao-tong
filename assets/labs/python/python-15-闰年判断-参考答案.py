years = [1900, 2000, 2004, 2026, 2028]
for y in years:
    if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:
        print(f"{y}：闰年")
    else:
        print(f"{y}：平年")
