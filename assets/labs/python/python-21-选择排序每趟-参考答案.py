nums = [54, 17, 76, 31, 22]
for i in range(len(nums) - 1):
    m = i
    for j in range(i + 1, len(nums)):
        if nums[j] < nums[m]:
            m = j
    nums[i], nums[m] = nums[m], nums[i]
    print(f"第{i + 1}趟：" + " ".join(map(str, nums)))
print("排序完成：" + " ".join(map(str, nums)))
