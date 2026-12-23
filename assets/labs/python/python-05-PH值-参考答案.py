ph_values = [4.5, 4.7, 5.6, 6.0, 7.0]
for ph in ph_values:
    if ph < 4.7:
        print("重度酸雨")
    elif ph <= 5.6:
        print("轻度酸雨")
    else:
        print("非酸雨")
