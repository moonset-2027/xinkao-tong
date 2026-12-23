times = [6.8, 7.3, 7.5, 9.5, 9.6]
for x in times:
    if x <= 7.3:
        print("优秀")
    elif x <= 7.5:
        print("良好")
    elif x <= 9.5:
        print("合格")
    else:
        print("不合格")
