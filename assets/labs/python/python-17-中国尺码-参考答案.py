heights = [152, 158, 165, 172, 181]
for h in heights:
    if h < 160:
        size = "S"
    elif h < 170:
        size = "M"
    elif h < 180:
        size = "L"
    else:
        size = "XL"
    print(f"{h}cm：{size}")
