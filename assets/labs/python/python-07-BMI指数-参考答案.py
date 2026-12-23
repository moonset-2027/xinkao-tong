data = [(1.60, 47), (1.60, 48), (1.60, 61), (1.60, 62), (1.70, 70)]
for h, w in data:
    bmi = w / h ** 2
    if bmi < 18.5:
        print("您的体型为偏瘦")
    elif bmi <= 24:
        print("您的体型正常")
    else:
        print("您的体型为偏胖")
