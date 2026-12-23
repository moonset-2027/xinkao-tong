/* 信考通 · 上机操作题（考试风格重做题库）
 * 60 道：Python / Excel / Access 各 20 道。
 * Python 程序填空；Excel 合并居中/格式/简单公式/排序筛选/图表；Access 表结构基础操作。
 */
(function () {
  const XXK = window.XXK;
  XXK.labs = [
  {
    "id": "py-cube-volume",
    "no": "01",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "正方体体积",
    "tagline": "边长 → 体积 · for 循环 · 程序填空",
    "level": "基础",
    "minutes": 8,
    "points": 10,
    "summary": "已知 5 个正方体的边长，求每个正方体的体积。",
    "scenario": "一个正方体的体积 = 边长 × 边长 × 边长。程序中 sides 依次保存了 2、3、4、5、6 五条边长。请补全程序，逐行输出每个正方体的体积。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：体积为： 8",
      "第 2 组：体积为： 27",
      "第 3 组：体积为： 64",
      "第 4 组：体积为： 125",
      "第 5 组：体积为： 216"
    ],
    "guide": [
      "读程序：边长已经放在 sides 这个列表里。",
      "用 for 循环依次取出列表中的每个边长 a。",
      "正方体的体积是 a 的三次方，按“体积为： 数字”的格式输出。"
    ],
    "hints": [
      "a ** 3 表示 a 的三次方。",
      "print 里的中文、冒号和引号都要保留。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：体积为： 8",
        "第 2 组：体积为： 27",
        "第 3 组：体积为： 64",
        "第 4 组：体积为： 125",
        "第 5 组：体积为： 216"
      ],
      "expected": [
        "体积为： 8",
        "体积为： 27",
        "体积为： 64",
        "体积为： 125",
        "体积为： 216"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "体积为： 8\n体积为： 27\n体积为： 64\n体积为： 125\n体积为： 216",
    "fileLabel": "python-01-正方体体积.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-01-正方体体积.py",
        "filename": "python-01-正方体体积.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-01-正方体体积-参考答案.py",
        "filename": "python-01-正方体体积-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nsides = [2, 3, 4, 5, 6]\n①\n    print(\"体积为：\", ②)\n",
    "answerCode": "sides = [2, 3, 4, 5, 6]\nfor a in sides:\n    print(\"体积为：\", a ** 3)\n"
  },
  {
    "id": "py-bacteria-growth",
    "no": "02",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "细菌繁殖",
    "tagline": "每天翻一倍 · 乘方与循环 · 程序填空",
    "level": "基础",
    "minutes": 8,
    "points": 10,
    "summary": "一种细菌每天翻一倍，第 1 天有 10 个。求第 1、2、3、5、6 天的细菌总量。",
    "scenario": "第 1 天有 10 个细菌，此后每天的数量都是前一天的 2 倍。days 列表给出了要计算的天数 1、2、3、5、6，请补全程序，逐行输出“细菌总量为： 数量”。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：细菌总量为： 10",
      "第 2 组：细菌总量为： 20",
      "第 3 组：细菌总量为： 40",
      "第 4 组：细菌总量为： 160",
      "第 5 组：细菌总量为： 320"
    ],
    "guide": [
      "第 n 天的数量 = 10 × 2 的 (n−1) 次方。",
      "用 ** 表示乘方，指数 (n - 1) 不能写错。",
      "用 for 循环逐天计算并输出。"
    ],
    "hints": [
      "第 1 天是 10 个，不是 20 个。",
      "n = 6 时，10 × 2 ** 5 = 320。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：细菌总量为： 10",
        "第 2 组：细菌总量为： 20",
        "第 3 组：细菌总量为： 40",
        "第 4 组：细菌总量为： 160",
        "第 5 组：细菌总量为： 320"
      ],
      "expected": [
        "细菌总量为： 10",
        "细菌总量为： 20",
        "细菌总量为： 40",
        "细菌总量为： 160",
        "细菌总量为： 320"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "细菌总量为： 10\n细菌总量为： 20\n细菌总量为： 40\n细菌总量为： 160\n细菌总量为： 320",
    "fileLabel": "python-02-细菌繁殖.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-02-细菌繁殖.py",
        "filename": "python-02-细菌繁殖.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-02-细菌繁殖-参考答案.py",
        "filename": "python-02-细菌繁殖-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ndays = [1, 2, 3, 5, 6]\nfor n in days:\n    total = 10 * 2 ** ①\n    ②\n",
    "answerCode": "days = [1, 2, 3, 5, 6]\nfor n in days:\n    total = 10 * 2 ** (n - 1)\n    print(\"细菌总量为：\", total)\n"
  },
  {
    "id": "py-odd-even",
    "no": "03",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "奇偶性",
    "tagline": "判断奇偶 · if / else · 程序填空",
    "level": "基础",
    "minutes": 8,
    "points": 10,
    "summary": "判断 5 个正整数的奇偶性。",
    "scenario": "nums 列表给出了 4、7、10、15、22 五个正整数。偶数输出“是偶数。”，奇数输出“是奇数。”请补全程序并逐行输出结果。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：是偶数。",
      "第 2 组：是奇数。",
      "第 3 组：是偶数。",
      "第 4 组：是奇数。",
      "第 5 组：是偶数。"
    ],
    "guide": [
      "用 x % 2 的余数判断奇偶：余数为 0 是偶数。",
      "if 后面写判断条件，注意使用 ==。",
      "else 分支负责奇数。"
    ],
    "hints": [
      "== 是判断相等，= 是赋值。",
      "条件行和 else 行末尾都要有英文冒号。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：是偶数。",
        "第 2 组：是奇数。",
        "第 3 组：是偶数。",
        "第 4 组：是奇数。",
        "第 5 组：是偶数。"
      ],
      "expected": [
        "是偶数。",
        "是奇数。",
        "是偶数。",
        "是奇数。",
        "是偶数。"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "是偶数。\n是奇数。\n是偶数。\n是奇数。\n是偶数。",
    "fileLabel": "python-03-奇偶性.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-03-奇偶性.py",
        "filename": "python-03-奇偶性.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-03-奇偶性-参考答案.py",
        "filename": "python-03-奇偶性-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nnums = [4, 7, 10, 15, 22]\nfor x in nums:\n    if ①:\n        print(\"是偶数。\")\n    ②\n        print(\"是奇数。\")\n",
    "answerCode": "nums = [4, 7, 10, 15, 22]\nfor x in nums:\n    if x % 2 == 0:\n        print(\"是偶数。\")\n    else:\n        print(\"是奇数。\")\n"
  },
  {
    "id": "py-sprint-grade",
    "no": "04",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "折算等级",
    "tagline": "50 米成绩分四档 · if / elif · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "按 50 米短跑成绩判定优秀、良好、合格或不合格。",
    "scenario": "折算规则：成绩不超过 7.3 秒为优秀；超过 7.3 秒且不超过 7.5 秒为良好；超过 7.5 秒且不超过 9.5 秒为合格；超过 9.5 秒为不合格。times 中依次是 6.8、7.3、7.5、9.5、9.6，请补全程序并逐行输出等级。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：优秀",
      "第 2 组：优秀",
      "第 3 组：良好",
      "第 4 组：合格",
      "第 5 组：不合格"
    ],
    "guide": [
      "用 if / elif / else 从快到慢依次判断。",
      "注意边界：7.3 是优秀，7.5 是良好，9.5 是合格。",
      "每个分支只输出“优秀 / 良好 / 合格 / 不合格”。"
    ],
    "hints": [
      "前一个条件不成立，才会进入 elif。",
      "成绩越小越好，所以先判断 x <= 7.3。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：优秀",
        "第 2 组：优秀",
        "第 3 组：良好",
        "第 4 组：合格",
        "第 5 组：不合格"
      ],
      "expected": [
        "优秀",
        "优秀",
        "良好",
        "合格",
        "不合格"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "优秀\n优秀\n良好\n合格\n不合格",
    "fileLabel": "python-04-折算等级.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-04-折算等级.py",
        "filename": "python-04-折算等级.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-04-折算等级-参考答案.py",
        "filename": "python-04-折算等级-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ntimes = [6.8, 7.3, 7.5, 9.5, 9.6]\nfor x in times:\n    if ①:\n        print(\"优秀\")\n    ②\n        print(\"良好\")\n    ③\n        print(\"合格\")\n    ④\n        print(\"不合格\")\n",
    "answerCode": "times = [6.8, 7.3, 7.5, 9.5, 9.6]\nfor x in times:\n    if x <= 7.3:\n        print(\"优秀\")\n    elif x <= 7.5:\n        print(\"良好\")\n    elif x <= 9.5:\n        print(\"合格\")\n    else:\n        print(\"不合格\")\n"
  },
  {
    "id": "py-ph",
    "no": "05",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "PH值",
    "tagline": "三档酸雨判断 · if / elif · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "按 PH 值判断雨水属于重度酸雨、轻度酸雨还是非酸雨。",
    "scenario": "规则：PH 值小于 4.7 为“重度酸雨”；大于等于 4.7 且不超过 5.6 为“轻度酸雨”；大于 5.6 为“非酸雨”。ph_values 中依次是 4.5、4.7、5.6、6.0、7.0，请补全程序并逐行输出。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：重度酸雨",
      "第 2 组：轻度酸雨",
      "第 3 组：轻度酸雨",
      "第 4 组：非酸雨",
      "第 5 组：非酸雨"
    ],
    "guide": [
      "先判断 PH 是否小于 4.7。",
      "4.7 和 5.6 都属于“轻度酸雨”，所以第二段用 <=。",
      "两个条件都不成立时输出“非酸雨”。"
    ],
    "hints": [
      "5.6 时是轻度酸雨，不是非酸雨。",
      "elif 是 else if 的缩写，后面同样要写条件。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：重度酸雨",
        "第 2 组：轻度酸雨",
        "第 3 组：轻度酸雨",
        "第 4 组：非酸雨",
        "第 5 组：非酸雨"
      ],
      "expected": [
        "重度酸雨",
        "轻度酸雨",
        "轻度酸雨",
        "非酸雨",
        "非酸雨"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "重度酸雨\n轻度酸雨\n轻度酸雨\n非酸雨\n非酸雨",
    "fileLabel": "python-05-PH值.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-05-PH值.py",
        "filename": "python-05-PH值.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-05-PH值-参考答案.py",
        "filename": "python-05-PH值-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nph_values = [4.5, 4.7, 5.6, 6.0, 7.0]\nfor ph in ph_values:\n    if ①:\n        print(\"重度酸雨\")\n    ②\n        print(\"轻度酸雨\")\n    ③\n        print(\"非酸雨\")\n",
    "answerCode": "ph_values = [4.5, 4.7, 5.6, 6.0, 7.0]\nfor ph in ph_values:\n    if ph < 4.7:\n        print(\"重度酸雨\")\n    elif ph <= 5.6:\n        print(\"轻度酸雨\")\n    else:\n        print(\"非酸雨\")\n"
  },
  {
    "id": "py-swap",
    "no": "06",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "交换数据",
    "tagline": "让大数在前 · 交换变量 · 程序填空",
    "level": "基础",
    "minutes": 8,
    "points": 10,
    "summary": "5 对整数，把每对中的较大数放到前面再输出。",
    "scenario": "pairs 保存了 (3, 8)、(9, 2)、(5, 5)、(12, 4)、(1, 7) 五对整数。若前一个数比后一个数小，就交换两个数。请补全程序，每行按“大数是 大数 小数是 小数”输出。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：大数是 8 小数是 3",
      "第 2 组：大数是 9 小数是 2",
      "第 3 组：大数是 5 小数是 5",
      "第 4 组：大数是 12 小数是 4",
      "第 5 组：大数是 7 小数是 1"
    ],
    "guide": [
      "a 在前、b 在后；如果 a 比 b 小，就交换它们。",
      "Python 可以一行交换两个变量：a, b = b, a。",
      "交换后统一按“大数是 … 小数是 …”输出。"
    ],
    "hints": [
      "变量交换不交换数值本身，怎么比大小要看清楚。",
      "5 和 5 相等时不需要交换。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：大数是 8 小数是 3",
        "第 2 组：大数是 9 小数是 2",
        "第 3 组：大数是 5 小数是 5",
        "第 4 组：大数是 12 小数是 4",
        "第 5 组：大数是 7 小数是 1"
      ],
      "expected": [
        "大数是 8 小数是 3",
        "大数是 9 小数是 2",
        "大数是 5 小数是 5",
        "大数是 12 小数是 4",
        "大数是 7 小数是 1"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "大数是 8 小数是 3\n大数是 9 小数是 2\n大数是 5 小数是 5\n大数是 12 小数是 4\n大数是 7 小数是 1",
    "fileLabel": "python-06-交换数据.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-06-交换数据.py",
        "filename": "python-06-交换数据.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-06-交换数据-参考答案.py",
        "filename": "python-06-交换数据-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\npairs = [(3, 8), (9, 2), (5, 5), (12, 4), (1, 7)]\nfor a, b in pairs:\n    if ①:\n        ②\n    print(\"大数是\", a, \"小数是\", b)\n",
    "answerCode": "pairs = [(3, 8), (9, 2), (5, 5), (12, 4), (1, 7)]\nfor a, b in pairs:\n    if a < b:\n        a, b = b, a\n    print(\"大数是\", a, \"小数是\", b)\n"
  },
  {
    "id": "py-bmi",
    "no": "07",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "BMI指数",
    "tagline": "BMI 三段判断 · if / elif · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "根据身高和体重计算 BMI，并判断偏瘦、正常或偏胖。",
    "scenario": "BMI = 体重（千克）÷ 身高（米）的平方。BMI < 18.5 为偏瘦，18.5 ≤ BMI ≤ 24 为正常，BMI > 24 为偏胖。data 中依次是 (1.60,47)、(1.60,48)、(1.60,61)、(1.60,62)、(1.70,70)，请补全程序并逐行输出体型。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：您的体型为偏瘦",
      "第 2 组：您的体型正常",
      "第 3 组：您的体型正常",
      "第 4 组：您的体型为偏胖",
      "第 5 组：您的体型为偏胖"
    ],
    "guide": [
      "BMI 公式是体重除以身高的平方：w / h ** 2。",
      "按偏瘦、正常、偏胖三挡判断，注意 24 属于正常。",
      "每行只输出对应的体型文字。"
    ],
    "hints": [
      "身高要平方：h ** 2。",
      "只有前一个条件不成立时才检查 bmi <= 24。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：您的体型为偏瘦",
        "第 2 组：您的体型正常",
        "第 3 组：您的体型正常",
        "第 4 组：您的体型为偏胖",
        "第 5 组：您的体型为偏胖"
      ],
      "expected": [
        "您的体型为偏瘦",
        "您的体型正常",
        "您的体型正常",
        "您的体型为偏胖",
        "您的体型为偏胖"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "您的体型为偏瘦\n您的体型正常\n您的体型正常\n您的体型为偏胖\n您的体型为偏胖",
    "fileLabel": "python-07-BMI指数.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-07-BMI指数.py",
        "filename": "python-07-BMI指数.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-07-BMI指数-参考答案.py",
        "filename": "python-07-BMI指数-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ndata = [(1.60, 47), (1.60, 48), (1.60, 61), (1.60, 62), (1.70, 70)]\nfor h, w in data:\n    bmi = ①\n    if ②:\n        print(\"您的体型为偏瘦\")\n    elif ③:\n        print(\"您的体型正常\")\n    ④\n        print(\"您的体型为偏胖\")\n",
    "answerCode": "data = [(1.60, 47), (1.60, 48), (1.60, 61), (1.60, 62), (1.70, 70)]\nfor h, w in data:\n    bmi = w / h ** 2\n    if bmi < 18.5:\n        print(\"您的体型为偏瘦\")\n    elif bmi <= 24:\n        print(\"您的体型正常\")\n    else:\n        print(\"您的体型为偏胖\")\n"
  },
  {
    "id": "py-bike-fee",
    "no": "08",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "共享单车收费",
    "tagline": "30 分钟一档 · 调度费 20 元 · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按每 30 分钟 1.5 元、超出停车范围加收 20 元，计算 5 次骑行的费用。",
    "scenario": "共享单车每次骑行每 30 分钟收费 1.5 元，不满 30 分钟也按 30 分钟算；如果超出停车范围，再加收 20 元。rides 中是五次记录 (分钟, 是否超出)：20 否、30 否、31 否、60 是、75 是，请补全程序并逐行输出“本次骑行应付款为： 金额 元。”\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：本次骑行应付款为： 1.5 元。",
      "第 2 组：本次骑行应付款为： 1.5 元。",
      "第 3 组：本次骑行应付款为： 3.0 元。",
      "第 4 组：本次骑行应付款为： 23.0 元。",
      "第 5 组：本次骑行应付款为： 24.5 元。"
    ],
    "guide": [
      "先算骑行费：正好是 30 分钟的整数倍时用 t // 30 档；否则要多算一档。",
      "用 % 判断是否为 30 的整数倍。",
      "如果 c 为“是”，在骑行费上再加 20 元。"
    ],
    "hints": [
      "31 分钟按 60 分钟收费，所以是 3.0 元。",
      "60 分钟且超出范围：3.0 + 20 = 23.0 元。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：本次骑行应付款为： 1.5 元。",
        "第 2 组：本次骑行应付款为： 1.5 元。",
        "第 3 组：本次骑行应付款为： 3.0 元。",
        "第 4 组：本次骑行应付款为： 23.0 元。",
        "第 5 组：本次骑行应付款为： 24.5 元。"
      ],
      "expected": [
        "本次骑行应付款为： 1.5 元。",
        "本次骑行应付款为： 1.5 元。",
        "本次骑行应付款为： 3.0 元。",
        "本次骑行应付款为： 23.0 元。",
        "本次骑行应付款为： 24.5 元。"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "本次骑行应付款为： 1.5 元。\n本次骑行应付款为： 1.5 元。\n本次骑行应付款为： 3.0 元。\n本次骑行应付款为： 23.0 元。\n本次骑行应付款为： 24.5 元。",
    "fileLabel": "python-08-共享单车收费.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-08-共享单车收费.py",
        "filename": "python-08-共享单车收费.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-08-共享单车收费-参考答案.py",
        "filename": "python-08-共享单车收费-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nrides = [(20, \"否\"), (30, \"否\"), (31, \"否\"), (60, \"是\"), (75, \"是\")]\nfor t, c in rides:\n    if ①:\n        m = t // 30 * 1.5\n    else:\n        m = (②) * 1.5\n    if c == \"是\":\n        m = ③\n    print(\"本次骑行应付款为：\", m, \"元。\")\n",
    "answerCode": "rides = [(20, \"否\"), (30, \"否\"), (31, \"否\"), (60, \"是\"), (75, \"是\")]\nfor t, c in rides:\n    if t % 30 == 0:\n        m = t // 30 * 1.5\n    else:\n        m = (t // 30 + 1) * 1.5\n    if c == \"是\":\n        m = m + 20\n    print(\"本次骑行应付款为：\", m, \"元。\")\n"
  },
  {
    "id": "py-electricity",
    "no": "09",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "计算电费",
    "tagline": "阶梯电价 · if / elif · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按阶梯电价计算 5 个不同用电量的电费。",
    "scenario": "月用电量不超过 150 千瓦时的部分按 0.4 元/千瓦时；超过 150 到 400 的部分按 0.5 元/千瓦时；超过 400 的部分按 0.6 元/千瓦时。usage 中依次是 140、150、250、400、500，请补全程序并逐行输出“应交的电费是XX.X”。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：应交的电费是56.0",
      "第 2 组：应交的电费是60.0",
      "第 3 组：应交的电费是110.0",
      "第 4 组：应交的电费是185.0",
      "第 5 组：应交的电费是245.0"
    ],
    "guide": [
      "先判断用电量在哪一档。",
      "第二档要加上第一档 150 度的电费；第三档要加前两档的电费。",
      "用 f-string 的 :.1f 保留一位小数。"
    ],
    "hints": [
      "150 度属于第一档，400 度属于第二档。",
      "第三档不是全部按 0.6 元计算，而是分段相加。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：应交的电费是56.0",
        "第 2 组：应交的电费是60.0",
        "第 3 组：应交的电费是110.0",
        "第 4 组：应交的电费是185.0",
        "第 5 组：应交的电费是245.0"
      ],
      "expected": [
        "应交的电费是56.0",
        "应交的电费是60.0",
        "应交的电费是110.0",
        "应交的电费是185.0",
        "应交的电费是245.0"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "应交的电费是56.0\n应交的电费是60.0\n应交的电费是110.0\n应交的电费是185.0\n应交的电费是245.0",
    "fileLabel": "python-09-计算电费.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-09-计算电费.py",
        "filename": "python-09-计算电费.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-09-计算电费-参考答案.py",
        "filename": "python-09-计算电费-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nusage = [140, 150, 250, 400, 500]\nfor n in usage:\n    if ①:\n        s = n * 0.4\n    elif ②:\n        s = (n - 150) * 0.5 + 150 * 0.4\n    ④\n        s = ③ + 250 * 0.5 + 150 * 0.4\n    print(f\"应交的电费是{s:.1f}\")\n",
    "answerCode": "usage = [140, 150, 250, 400, 500]\nfor n in usage:\n    if n <= 150:\n        s = n * 0.4\n    elif n <= 400:\n        s = (n - 150) * 0.5 + 150 * 0.4\n    else:\n        s = (n - 400) * 0.6 + 250 * 0.5 + 150 * 0.4\n    print(f\"应交的电费是{s:.1f}\")\n"
  },
  {
    "id": "py-bus-count",
    "no": "10",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "租车数量",
    "tagline": "每车载 m−1 名学生 · 向上取整 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "每辆大巴留 1 个老师座位，计算 5 组学生人数需要租多少辆车。",
    "scenario": "春游的学生人数为 n，每辆大巴可坐 m 人，每辆车必须留一个座位给老师，所以每辆最多坐 m−1 名学生。trips 中是五组 (学生人数, 大巴座位数)：(45,60)、(60,60)、(100,53)、(60,61)、(120,41)。请补全程序，逐行输出“需要租车 数量 辆”。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：需要租车 1 辆",
      "第 2 组：需要租车 2 辆",
      "第 3 组：需要租车 2 辆",
      "第 4 组：需要租车 1 辆",
      "第 5 组：需要租车 3 辆"
    ],
    "guide": [
      "每辆车有一个老师座位，学生容量是 m−1 人。",
      "如果学生人数正好能被容量整除，直接相除；否则还要加 1 辆。",
      "用 % 判断能否整除，用 // 做整数除法。"
    ],
    "hints": [
      "45 人、每车坐 60 人时，学生容量是 59，需要 1 辆。",
      "60 人、容量 59 时，要租 2 辆，不是 1 辆。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：需要租车 1 辆",
        "第 2 组：需要租车 2 辆",
        "第 3 组：需要租车 2 辆",
        "第 4 组：需要租车 1 辆",
        "第 5 组：需要租车 3 辆"
      ],
      "expected": [
        "需要租车 1 辆",
        "需要租车 2 辆",
        "需要租车 2 辆",
        "需要租车 1 辆",
        "需要租车 3 辆"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "需要租车 1 辆\n需要租车 2 辆\n需要租车 2 辆\n需要租车 1 辆\n需要租车 3 辆",
    "fileLabel": "python-10-租车数量.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-10-租车数量.py",
        "filename": "python-10-租车数量.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-10-租车数量-参考答案.py",
        "filename": "python-10-租车数量-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ntrips = [(45, 60), (60, 60), (100, 53), (60, 61), (120, 41)]\nfor n, m in trips:\n    capacity = ①\n    if ②:\n        buses = n // capacity\n    else:\n        buses = ③\n    print(\"需要租车\", buses, \"辆\")\n",
    "answerCode": "trips = [(45, 60), (60, 60), (100, 53), (60, 61), (120, 41)]\nfor n, m in trips:\n    capacity = m - 1\n    if n % capacity == 0:\n        buses = n // capacity\n    else:\n        buses = n // capacity + 1\n    print(\"需要租车\", buses, \"辆\")\n"
  },
  {
    "id": "py-temp",
    "no": "11",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "摄氏华氏转换",
    "tagline": "cf / fc 两种方向 · if / else · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "把 5 组温度在摄氏与华氏之间互转，结果保留一位小数。",
    "scenario": "换算公式：华氏 = 摄氏 × 1.8 + 32；摄氏 = (华氏 − 32) ÷ 1.8。cases 中 \"cf\" 表示摄氏转华氏，\"fc\" 表示华氏转摄氏：(\"cf\",37)、(\"cf\",100)、(\"cf\",0)、(\"fc\",98.6)、(\"fc\",32)。请补全程序并逐行输出换算结果。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：98.6",
      "第 2 组：212.0",
      "第 3 组：32.0",
      "第 4 组：37.0",
      "第 5 组：0.0"
    ],
    "guide": [
      "action 是方向：cf 用 F = C × 1.8 + 32；fc 用 C = (F−32) / 1.8。",
      "判断方向时字符串要加引号。",
      "用 round(...,1) 保留一位小数后输出。"
    ],
    "hints": [
      "华氏转摄氏要先减 32，再除以 1.8。",
      "0 摄氏度是 32.0 华氏度。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：98.6",
        "第 2 组：212.0",
        "第 3 组：32.0",
        "第 4 组：37.0",
        "第 5 组：0.0"
      ],
      "expected": [
        "98.6",
        "212.0",
        "32.0",
        "37.0",
        "0.0"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "98.6\n212.0\n32.0\n37.0\n0.0",
    "fileLabel": "python-11-摄氏华氏转换.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-11-摄氏华氏转换.py",
        "filename": "python-11-摄氏华氏转换.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-11-摄氏华氏转换-参考答案.py",
        "filename": "python-11-摄氏华氏转换-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ncases = [(\"cf\", 37), (\"cf\", 100), (\"cf\", 0), (\"fc\", 98.6), (\"fc\", 32)]\nfor action, data in cases:\n    if ①:\n        print(round(②, 1))\n    else:\n        print(round(③, 1))\n",
    "answerCode": "cases = [(\"cf\", 37), (\"cf\", 100), (\"cf\", 0), (\"fc\", 98.6), (\"fc\", 32)]\nfor action, data in cases:\n    if action == \"cf\":\n        print(round(data * 1.8 + 32, 1))\n    else:\n        print(round((data - 32) / 1.8, 1))\n"
  },
  {
    "id": "py-list-max",
    "no": "12",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "列表最大数",
    "tagline": "擂台法找最大 · 双重循环 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "用“擂台法”分别求 5 个列表中的最大值。",
    "scenario": "groups 中有 5 个整数列表：[2,9,4]、[15,3,11]、[7,21,18]、[100,99,101]、[5,5,4]。用擂台法：先把列表第一个数当作最大值，再逐个比较并更新，最后输出最大值。请补全程序。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：9",
      "第 2 组：15",
      "第 3 组：21",
      "第 4 组：101",
      "第 5 组：5"
    ],
    "guide": [
      "把每组的第一个数作为“擂主” maxx。",
      "用 for 循环依次取出组里的每个数 k，和 maxx 比较。",
      "若 k 比 maxx 大，就把 maxx 更新为 k；一组结束后输出 maxx。"
    ],
    "hints": [
      "内层循环不能用 max( ) 代替，否则没有用到擂台法。",
      "几个数可能相等，不要用 > 之外把 maxx 替换成更小的值。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：9",
        "第 2 组：15",
        "第 3 组：21",
        "第 4 组：101",
        "第 5 组：5"
      ],
      "expected": [
        "9",
        "15",
        "21",
        "101",
        "5"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "9\n15\n21\n101\n5",
    "fileLabel": "python-12-列表最大数.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-12-列表最大数.py",
        "filename": "python-12-列表最大数.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-12-列表最大数-参考答案.py",
        "filename": "python-12-列表最大数-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ngroups = [[2, 9, 4], [15, 3, 11], [7, 21, 18], [100, 99, 101], [5, 5, 4]]\nfor group in groups:\n    maxx = group[0]\n    ①\n        if maxx < k:\n            ②\n    ③\n",
    "answerCode": "groups = [[2, 9, 4], [15, 3, 11], [7, 21, 18], [100, 99, 101], [5, 5, 4]]\nfor group in groups:\n    maxx = group[0]\n    for k in group:\n        if maxx < k:\n            maxx = k\n    print(maxx)\n"
  },
  {
    "id": "py-taxi",
    "no": "13",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "出租车计费",
    "tagline": "三段计费 · if / elif · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按出租车分段计价规则，计算 5 个路程的费用。",
    "scenario": "3 公里以内（含 3 公里）8 元；超过 3 公里到 10 公里（含 10 公里）的部分每公里 1.8 元；超过 10 公里的部分每公里 2.4 元。distances 中依次是 2.4、3、10、15、8 公里，请补全程序并逐行输出车费（保留一位小数）。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：8.0",
      "第 2 组：8.0",
      "第 3 组：20.6",
      "第 4 组：32.6",
      "第 5 组：17.0"
    ],
    "guide": [
      "先判断路程在哪个区间。",
      "超过 3 公里到 10 公里：8 + (w−3)×1.8。",
      "超过 10 公里：前 3 公里 8 元 + 7 公里 ×1.8 + 超出部分 ×2.4。"
    ],
    "hints": [
      "10 公里仍然属于第二档。",
      "输出只有数字，保留一位小数。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：8.0",
        "第 2 组：8.0",
        "第 3 组：20.6",
        "第 4 组：32.6",
        "第 5 组：17.0"
      ],
      "expected": [
        "8.0",
        "8.0",
        "20.6",
        "32.6",
        "17.0"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "8.0\n8.0\n20.6\n32.6\n17.0",
    "fileLabel": "python-13-出租车计费.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-13-出租车计费.py",
        "filename": "python-13-出租车计费.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-13-出租车计费-参考答案.py",
        "filename": "python-13-出租车计费-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ndistances = [2.4, 3, 10, 15, 8]\nfor w in distances:\n    if ①:\n        s = 8\n    elif ②:\n        s = 8 + (w - 3) * 1.8\n    else:\n        s = 8 + 7 * 1.8 + ③\n    ④\n",
    "answerCode": "distances = [2.4, 3, 10, 15, 8]\nfor w in distances:\n    if w <= 3:\n        s = 8\n    elif w <= 10:\n        s = 8 + (w - 3) * 1.8\n    else:\n        s = 8 + 7 * 1.8 + (w - 10) * 2.4\n    print(\"%.1f\" % s)\n"
  },
  {
    "id": "py-factorial",
    "no": "14",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "求n!",
    "tagline": "循环累积 · 0! = 1 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "用循环分别求 0、1、3、5、6 的阶乘。",
    "scenario": "n! = 1×2×…×n，并规定 0! = 1。程序依次计算 [0, 1, 3, 5, 6] 的阶乘，请补全程序并逐行输出结果。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：1",
      "第 2 组：1",
      "第 3 组：6",
      "第 4 组：120",
      "第 5 组：720"
    ],
    "guide": [
      "先把阶乘结果 f 设为 1。",
      "依次乘上 1、2、…、num；range 的终点要写成 num + 1。",
      "0! 不进入循环，结果仍然是 1。"
    ],
    "hints": [
      "不要从 0 开始乘，否则结果会变成 0。",
      "f *= i 等价于 f = f * i。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：1",
        "第 2 组：1",
        "第 3 组：6",
        "第 4 组：120",
        "第 5 组：720"
      ],
      "expected": [
        "1",
        "1",
        "6",
        "120",
        "720"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "1\n1\n6\n120\n720",
    "fileLabel": "python-14-求n!.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-14-求n!.py",
        "filename": "python-14-求n!.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-14-求n!-参考答案.py",
        "filename": "python-14-求n!-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nfor num in ①:\n    f = 1\n    for i in ②:\n        ③\n    print(f)\n",
    "answerCode": "for num in [0, 1, 3, 5, 6]:\n    f = 1\n    for i in range(1, num + 1):\n        f *= i\n    print(f)\n"
  },
  {
    "id": "py-narcissistic",
    "no": "15",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "水仙花数",
    "tagline": "三位数拆位 · 立方和比较 · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "用循环找出 100～999 的所有水仙花数。",
    "scenario": "水仙花数是指各位数字的立方和等于本身的 3 位数，例如 153 = 1³+5³+3³。请补全程序，第一行输出“所有水仙花数:”，之后每行输出一个符合条件的数。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：所有水仙花数:",
      "第 2 组：153",
      "第 3 组：370",
      "第 4 组：371",
      "第 5 组：407"
    ],
    "guide": [
      "三位数的范围是 100 到 999，因此 range 的终点写 1000。",
      "百位：x // 100；十位：(x // 10) % 10；个位：x % 10。",
      "把三个数字的立方和与 x 比较，相等就输出 x。"
    ],
    "hints": [
      "range(100, 1000) 包含 100、不包含 1000。",
      "== 比较是否相等，= 是赋值。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：所有水仙花数:",
        "第 2 组：153",
        "第 3 组：370",
        "第 4 组：371",
        "第 5 组：407"
      ],
      "expected": [
        "所有水仙花数:",
        "153",
        "370",
        "371",
        "407"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "所有水仙花数:\n153\n370\n371\n407",
    "fileLabel": "python-15-水仙花数.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-15-水仙花数.py",
        "filename": "python-15-水仙花数.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-15-水仙花数-参考答案.py",
        "filename": "python-15-水仙花数-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nprint(\"所有水仙花数:\")\nfor x in range(100, ①):\n    b = ②\n    s = (x // 10) % 10\n    g = ③\n    if x == ④:\n        print(x)\n",
    "answerCode": "print(\"所有水仙花数:\")\nfor x in range(100, 1000):\n    b = x // 100\n    s = (x // 10) % 10\n    g = x % 10\n    if x == b ** 3 + s ** 3 + g ** 3:\n        print(x)\n"
  },
  {
    "id": "py-odd-even-sum",
    "no": "16",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "奇偶求和",
    "tagline": "遍历并分类累加 · 双重循环 · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "给出 5 组整数，分别求每组中所有偶数的和与所有奇数的和。",
    "scenario": "groups 中有 5 组整数：[2,1,5,3,6]、[1,2,3,4]、[7]、[0,2,4]、[5,5,5]。请补全程序，对每组数分别求出偶数的和与奇数的和，并按“偶数和为： … 奇数和为： …”输出。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：偶数和为： 8 奇数和为： 9",
      "第 2 组：偶数和为： 6 奇数和为： 4",
      "第 3 组：偶数和为： 0 奇数和为： 7",
      "第 4 组：偶数和为： 6 奇数和为： 0",
      "第 5 组：偶数和为： 0 奇数和为： 15"
    ],
    "guide": [
      "每处理一组数之前，把偶数和 even、奇数和 odd 都重置为 0。",
      "用 a % 2 是否为 0 判断偶数。",
      "每遇到一个数，按奇偶加到对应的和里；一组结束后输出两个和。"
    ],
    "hints": [
      "0 是偶数。",
      "每换到下一组时，要重新把 even、odd 设为 0。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：偶数和为： 8 奇数和为： 9",
        "第 2 组：偶数和为： 6 奇数和为： 4",
        "第 3 组：偶数和为： 0 奇数和为： 7",
        "第 4 组：偶数和为： 6 奇数和为： 0",
        "第 5 组：偶数和为： 0 奇数和为： 15"
      ],
      "expected": [
        "偶数和为： 8 奇数和为： 9",
        "偶数和为： 6 奇数和为： 4",
        "偶数和为： 0 奇数和为： 7",
        "偶数和为： 6 奇数和为： 0",
        "偶数和为： 0 奇数和为： 15"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "偶数和为： 8 奇数和为： 9\n偶数和为： 6 奇数和为： 4\n偶数和为： 0 奇数和为： 7\n偶数和为： 6 奇数和为： 0\n偶数和为： 0 奇数和为： 15",
    "fileLabel": "python-16-奇偶求和.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-16-奇偶求和.py",
        "filename": "python-16-奇偶求和.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-16-奇偶求和-参考答案.py",
        "filename": "python-16-奇偶求和-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ngroups = [[2, 1, 5, 3, 6], [1, 2, 3, 4], [7], [0, 2, 4], [5, 5, 5]]\nfor group in groups:\n    even = 0\n    odd = 0\n    for a in group:\n        if ①:\n            ②\n        else:\n            ③\n    print(\"偶数和为：\", even, \"奇数和为：\", odd)\n",
    "answerCode": "groups = [[2, 1, 5, 3, 6], [1, 2, 3, 4], [7], [0, 2, 4], [5, 5, 5]]\nfor group in groups:\n    even = 0\n    odd = 0\n    for a in group:\n        if a % 2 == 0:\n            even += a\n        else:\n            odd += a\n    print(\"偶数和为：\", even, \"奇数和为：\", odd)\n"
  },
  {
    "id": "py-sum-100",
    "no": "17",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "1~100的和",
    "tagline": "从 1 累加到 n · for 循环 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "用循环求 1+2+…+n，分别计算 n=20、40、60、80、100 的结果。",
    "scenario": "请补全程序，用循环分别求出 1 到 n 的和，n 依次取 limits 中的 20、40、60、80、100，并按“1~n的和是：结果”逐行输出（n 换成对应的数）。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：1~20的和是：210",
      "第 2 组：1~40的和是：820",
      "第 3 组：1~60的和是：1830",
      "第 4 组：1~80的和是：3240",
      "第 5 组：1~100的和是：5050"
    ],
    "guide": [
      "每次计算新的一轮之前，把和 s 设为 0。",
      "range(1, n + 1) 依次产生 1 到 n。",
      "在循环体里把 i 累加到 s 中，最后按格式输出。"
    ],
    "hints": [
      "range 的终点不包含 n + 1，所以会包含 n。",
      "1 到 100 的和是 5050，可以用来检查。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：1~20的和是：210",
        "第 2 组：1~40的和是：820",
        "第 3 组：1~60的和是：1830",
        "第 4 组：1~80的和是：3240",
        "第 5 组：1~100的和是：5050"
      ],
      "expected": [
        "1~20的和是：210",
        "1~40的和是：820",
        "1~60的和是：1830",
        "1~80的和是：3240",
        "1~100的和是：5050"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "1~20的和是：210\n1~40的和是：820\n1~60的和是：1830\n1~80的和是：3240\n1~100的和是：5050",
    "fileLabel": "python-17-1~100的和.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-17-1~100的和.py",
        "filename": "python-17-1~100的和.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-17-1~100的和-参考答案.py",
        "filename": "python-17-1~100的和-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nlimits = [20, 40, 60, 80, 100]\nfor n in limits:\n    s = 0\n    for i in ①:\n        ②\n    print(\"1~%d的和是：%d\" % (n, s))\n",
    "answerCode": "limits = [20, 40, 60, 80, 100]\nfor n in limits:\n    s = 0\n    for i in range(1, n + 1):\n        s += i\n    print(\"1~%d的和是：%d\" % (n, s))\n"
  },
  {
    "id": "py-everest",
    "no": "18",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "珠穆朗玛峰的高度",
    "tagline": "纸张对折 · while 循环 · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "一张 0.08 毫米厚的纸，对折一次厚度翻倍。求超过 5 个目标高度各要对折多少次。",
    "scenario": "每次对折后，纸的厚度都变成原来的 2 倍。初始厚度是 0.08 毫米。targets 中是五个目标厚度（毫米）：10、1000、100000、1000000、8844430（珠穆朗玛峰的高度）。用 while 循环求至少对折多少次后，纸的厚度会超过目标，请补全程序并逐行输出“至少对折 次数 次”。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：至少对折 7 次",
      "第 2 组：至少对折 14 次",
      "第 3 组：至少对折 21 次",
      "第 4 组：至少对折 24 次",
      "第 5 组：至少对折 27 次"
    ],
    "guide": [
      "每算一个新的目标，都把纸的厚度 h 重置为 0.08，把次数 count 重置为 0。",
      "只要 h 还没有超过 limit，就继续对折：次数加 1，厚度乘 2。",
      "当 h 首次大于 limit 时结束循环，输出对折次数。"
    ],
    "hints": [
      "while 的条件要包含“等于目标”的情况，因为题目要“超过”目标。",
      "每对折一次，厚度只翻倍一次，所以 h = h * 2 只写在循环体里。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：至少对折 7 次",
        "第 2 组：至少对折 14 次",
        "第 3 组：至少对折 21 次",
        "第 4 组：至少对折 24 次",
        "第 5 组：至少对折 27 次"
      ],
      "expected": [
        "至少对折 7 次",
        "至少对折 14 次",
        "至少对折 21 次",
        "至少对折 24 次",
        "至少对折 27 次"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "至少对折 7 次\n至少对折 14 次\n至少对折 21 次\n至少对折 24 次\n至少对折 27 次",
    "fileLabel": "python-18-珠穆朗玛峰的高度.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-18-珠穆朗玛峰的高度.py",
        "filename": "python-18-珠穆朗玛峰的高度.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-18-珠穆朗玛峰的高度-参考答案.py",
        "filename": "python-18-珠穆朗玛峰的高度-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ntargets = [10, 1000, 100000, 1000000, 8844430]\nfor limit in targets:\n    h = 0.08\n    count = 0\n    ①\n        ②\n        ③\n    print(\"至少对折\", count, \"次\")\n",
    "answerCode": "targets = [10, 1000, 100000, 1000000, 8844430]\nfor limit in targets:\n    h = 0.08\n    count = 0\n    while h <= limit:\n        count = count + 1\n        h = h * 2\n    print(\"至少对折\", count, \"次\")\n"
  },
  {
    "id": "py-perfect",
    "no": "19",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "完全数判断",
    "tagline": "真因子求和 · 双重循环 · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "判断 6、12、28、496、9 这 5 个正整数哪些是完全数。",
    "scenario": "如果一个正整数等于它所有真因子（不含自身）的和，它就是完全数。例如 6 = 1+2+3。nums 中有 6、12、28、496、9，请补全程序，是完全数输出 Yes!，否则输出 No!。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：Yes!",
      "第 2 组：No!",
      "第 3 组：Yes!",
      "第 4 组：Yes!",
      "第 5 组：No!"
    ],
    "guide": [
      "对每个 x，把它的真因子和 s 记为 0。",
      "j 从 1 到 x−1，若 x % j == 0，就说明 j 是因子，把 j 加到 s。",
      "最后比较 x 和 s，相等输出 Yes!，否则输出 No!。"
    ],
    "hints": [
      "真因子不包含 x 自己，所以 range 的终点是 x，不是 x+1。",
      "1 也是所有正整数的因子。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：Yes!",
        "第 2 组：No!",
        "第 3 组：Yes!",
        "第 4 组：Yes!",
        "第 5 组：No!"
      ],
      "expected": [
        "Yes!",
        "No!",
        "Yes!",
        "Yes!",
        "No!"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "Yes!\nNo!\nYes!\nYes!\nNo!",
    "fileLabel": "python-19-完全数判断.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-19-完全数判断.py",
        "filename": "python-19-完全数判断.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-19-完全数判断-参考答案.py",
        "filename": "python-19-完全数判断-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nnums = [6, 12, 28, 496, 9]\nfor x in nums:\n    s = 0\n    for j in ①:\n        if ②:\n            ③\n    if ④:\n        print(\"Yes!\")\n    else:\n        print(\"No!\")\n",
    "answerCode": "nums = [6, 12, 28, 496, 9]\nfor x in nums:\n    s = 0\n    for j in range(1, x):\n        if x % j == 0:\n            s += j\n    if x == s:\n        print(\"Yes!\")\n    else:\n        print(\"No!\")\n"
  },
  {
    "id": "py-fib",
    "no": "20",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "迭代法求斐波那契数列",
    "tagline": "前两项相加 · 迭代更新 · 程序填空",
    "level": "进阶",
    "minutes": 12,
    "points": 10,
    "summary": "用迭代法求斐波那契数列第 n 项，分别计算 n=1、2、3、5、8。",
    "scenario": "斐波那契数列的第 1、2 项都是 1，从第 3 项起每一项都等于前两项之和。nums 中是 1、2、3、5、8，请补全程序，逐行输出“第 n 个数是 值”。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第 1 组：第 1 个数是 1",
      "第 2 组：第 2 个数是 1",
      "第 3 组：第 3 个数是 2",
      "第 4 组：第 5 个数是 5",
      "第 5 组：第 8 个数是 21"
    ],
    "guide": [
      "前两项都是 1，把 f1、f2 都设为 1。",
      "从第 3 项一直算到第 n 项，所以 range 从 3 开始，终点是 n + 1。",
      "每一步把原来的 f2 变成新的 f1，把 f1 + f2 变成新的 f2。"
    ],
    "hints": [
      "用 a, b = b, a + b 这样的写法，可以不用临时变量完成更新。",
      "n=1、2 时循环不执行，结果都是 1。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第 1 组：第 1 个数是 1",
        "第 2 组：第 2 个数是 1",
        "第 3 组：第 3 个数是 2",
        "第 4 组：第 5 个数是 5",
        "第 5 组：第 8 个数是 21"
      ],
      "expected": [
        "第 1 个数是 1",
        "第 2 个数是 1",
        "第 3 个数是 2",
        "第 5 个数是 5",
        "第 8 个数是 21"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "第 1 个数是 1\n第 2 个数是 1\n第 3 个数是 2\n第 5 个数是 5\n第 8 个数是 21",
    "fileLabel": "python-20-迭代法求斐波那契数列.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-20-迭代法求斐波那契数列.py",
        "filename": "python-20-迭代法求斐波那契数列.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-20-迭代法求斐波那契数列-参考答案.py",
        "filename": "python-20-迭代法求斐波那契数列-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nnums = ①\nfor n in nums:\n    f1 = f2 = 1\n    for i in ②:\n        ③\n    print(\"第\", n, \"个数是\", f2)\n",
    "answerCode": "nums = [1, 2, 3, 5, 8]\nfor n in nums:\n    f1 = f2 = 1\n    for i in range(3, n + 1):\n        f1, f2 = f2, f1 + f2\n    print(\"第\", n, \"个数是\", f2)\n"
  },
  {
    "id": "excel-reading",
    "no": "21",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "校园阅读时长统计",
    "tagline": "合并居中 · 基础格式 · 排序 · 筛选",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并筛选记录。",
    "scenario": "学校整理了“校园阅读时长统计”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序与筛选。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总时长（分钟）”。",
      "选中 A2:E14，按“总时长（分钟）”列从高到低排序（整行一起移动）。",
      "选中 A2:E14，开启筛选，只显示“总时长（分钟）”不低于 90 的记录。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。最后完成筛选。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-01-校园阅读时长统计-素材.xlsx",
        "filename": "excel-01-校园阅读时长统计-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-01-校园阅读时长统计-参考答案.xlsx",
        "filename": "excel-01-校园阅读时长统计-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总时长（分钟）”最高",
          "孙悦（100）"
        ],
        [
          "“总时长（分钟）”最低",
          "吴昊（59）"
        ],
        [
          "筛选结果",
          "“总时长（分钟）”不低于 90 的记录 2 条"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-book-sales",
    "no": "22",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "图书销售汇总",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“图书销售汇总”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3*D3，向下填充至 E14，计算“销售金额（元）”。",
      "选中 A2:E14，按“销售金额（元）”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“各图书销售金额对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-02-图书销售汇总-素材.xlsx",
        "filename": "excel-02-图书销售汇总-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-02-图书销售汇总-参考答案.xlsx",
        "filename": "excel-02-图书销售汇总-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3*D3"
        }
      ],
      "expected": [
        [
          "“销售金额（元）”最高",
          "钥匙扣（400）"
        ],
        [
          "“销售金额（元）”最低",
          "笔记本（64）"
        ],
        [
          "图表",
          "各图书销售金额对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-score-analysis",
    "no": "23",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "信息技术模拟成绩分析",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“信息技术模拟成绩分析”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“信息技术模拟成绩总分对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-03-信息技术模拟成绩分析-素材.xlsx",
        "filename": "excel-03-信息技术模拟成绩分析-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-03-信息技术模拟成绩分析-参考答案.xlsx",
        "filename": "excel-03-信息技术模拟成绩分析-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "吴昊（91）"
        ],
        [
          "“总分”最低",
          "何平（61）"
        ],
        [
          "图表",
          "信息技术模拟成绩总分对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-jump-rope",
    "no": "24",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "跳绳两轮得分统计",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“跳绳两轮得分统计”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入折线图，标题为“跳绳两轮总分变化”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-04-跳绳两轮得分统计-素材.xlsx",
        "filename": "excel-04-跳绳两轮得分统计-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-04-跳绳两轮得分统计-参考答案.xlsx",
        "filename": "excel-04-跳绳两轮得分统计-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "张明（103）"
        ],
        [
          "“总分”最低",
          "赵强（65）"
        ],
        [
          "图表",
          "跳绳两轮总分变化（折线图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-environment-quiz",
    "no": "25",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "环保知识竞赛成绩统计",
    "tagline": "合并居中 · 基础格式 · 排序 · 筛选",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并筛选记录。",
    "scenario": "学校整理了“环保知识竞赛成绩统计”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序与筛选。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "选中 A2:E14，开启筛选，只显示“总分”不低于 80 的记录。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。最后完成筛选。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-05-环保知识竞赛成绩统计-素材.xlsx",
        "filename": "excel-05-环保知识竞赛成绩统计-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-05-环保知识竞赛成绩统计-参考答案.xlsx",
        "filename": "excel-05-环保知识竞赛成绩统计-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "李华（98）"
        ],
        [
          "“总分”最低",
          "刘洋（61）"
        ],
        [
          "筛选结果",
          "“总分”不低于 80 的记录 8 条"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-ethics-quiz",
    "no": "26",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "文明礼仪知识测试",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“文明礼仪知识测试”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“文明礼仪测试总分对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-06-文明礼仪知识测试-素材.xlsx",
        "filename": "excel-06-文明礼仪知识测试-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-06-文明礼仪知识测试-参考答案.xlsx",
        "filename": "excel-06-文明礼仪知识测试-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "郑欣（97）"
        ],
        [
          "“总分”最低",
          "王芳（60）"
        ],
        [
          "图表",
          "文明礼仪测试总分对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-hero-character",
    "no": "27",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "汉字听写大赛",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“汉字听写大赛”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“汉字听写大赛总分对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-07-汉字听写大赛-素材.xlsx",
        "filename": "excel-07-汉字听写大赛-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-07-汉字听写大赛-参考答案.xlsx",
        "filename": "excel-07-汉字听写大赛-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "王芳（96）"
        ],
        [
          "“总分”最低",
          "周敏（69）"
        ],
        [
          "图表",
          "汉字听写大赛总分对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-mental-quiz",
    "no": "28",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "心理健康知识竞赛",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“心理健康知识竞赛”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“心理健康知识竞赛总分对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-08-心理健康知识竞赛-素材.xlsx",
        "filename": "excel-08-心理健康知识竞赛-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-08-心理健康知识竞赛-参考答案.xlsx",
        "filename": "excel-08-心理健康知识竞赛-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "李华（100）"
        ],
        [
          "“总分”最低",
          "吴昊（68）"
        ],
        [
          "图表",
          "心理健康知识竞赛总分对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-lab-assessment",
    "no": "29",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "生物实验操作考核",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“生物实验操作考核”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“生物实验操作总分对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-09-生物实验操作考核-素材.xlsx",
        "filename": "excel-09-生物实验操作考核-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-09-生物实验操作考核-参考答案.xlsx",
        "filename": "excel-09-生物实验操作考核-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "何平（99）"
        ],
        [
          "“总分”最低",
          "张明（63）"
        ],
        [
          "图表",
          "生物实验操作总分对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-labor-practice",
    "no": "30",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "劳动技能考核",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“劳动技能考核”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“劳动技能考核总分对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-10-劳动技能考核-素材.xlsx",
        "filename": "excel-10-劳动技能考核-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-10-劳动技能考核-参考答案.xlsx",
        "filename": "excel-10-劳动技能考核-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "赵强（102）"
        ],
        [
          "“总分”最低",
          "刘洋（69）"
        ],
        [
          "图表",
          "劳动技能考核总分对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-sports-points",
    "no": "31",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "校运会个人积分",
    "tagline": "合并居中 · 基础格式 · 排序 · 筛选",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并筛选记录。",
    "scenario": "学校整理了“校运会个人积分”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序与筛选。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "选中 A2:E14，开启筛选，只显示“总分”不低于 80 的记录。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。最后完成筛选。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-11-校运会个人积分-素材.xlsx",
        "filename": "excel-11-校运会个人积分-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-11-校运会个人积分-参考答案.xlsx",
        "filename": "excel-11-校运会个人积分-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "王芳（94）"
        ],
        [
          "“总分”最低",
          "高宁（64）"
        ],
        [
          "筛选结果",
          "“总分”不低于 80 的记录 9 条"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-reading-quiz",
    "no": "32",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "课外阅读竞赛",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“课外阅读竞赛”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“课外阅读竞赛总分对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-12-课外阅读竞赛-素材.xlsx",
        "filename": "excel-12-课外阅读竞赛-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-12-课外阅读竞赛-参考答案.xlsx",
        "filename": "excel-12-课外阅读竞赛-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "刘洋（95）"
        ],
        [
          "“总分”最低",
          "孙悦（69）"
        ],
        [
          "图表",
          "课外阅读竞赛总分对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-it-quiz",
    "no": "33",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "网络安全知识测试",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“网络安全知识测试”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3+D3，向下填充至 E14，计算“总分”。",
      "选中 A2:E14，按“总分”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“网络安全测试总分对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-13-网络安全知识测试-素材.xlsx",
        "filename": "excel-13-网络安全知识测试-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-13-网络安全知识测试-参考答案.xlsx",
        "filename": "excel-13-网络安全知识测试-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3+D3"
        }
      ],
      "expected": [
        [
          "“总分”最高",
          "何平（100）"
        ],
        [
          "“总分”最低",
          "王芳（61）"
        ],
        [
          "图表",
          "网络安全测试总分对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-flea-market",
    "no": "34",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "校园跳蚤市场义卖",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“校园跳蚤市场义卖”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3*D3，向下填充至 E14，计算“销售金额（元）”。",
      "选中 A2:E14，按“销售金额（元）”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入饼图，标题为“义卖物品销售额占比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-14-校园跳蚤市场义卖-素材.xlsx",
        "filename": "excel-14-校园跳蚤市场义卖-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-14-校园跳蚤市场义卖-参考答案.xlsx",
        "filename": "excel-14-校园跳蚤市场义卖-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3*D3"
        }
      ],
      "expected": [
        [
          "“销售金额（元）”最高",
          "文件夹（570）"
        ],
        [
          "“销售金额（元）”最低",
          "笔记本（24）"
        ],
        [
          "图表",
          "义卖物品销售额占比（饼图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-farm-sale",
    "no": "35",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "校园农场蔬菜义卖",
    "tagline": "合并居中 · 基础格式 · 排序 · 筛选",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并筛选记录。",
    "scenario": "学校整理了“校园农场蔬菜义卖”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序与筛选。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3*D3，向下填充至 E14，计算“销售金额（元）”。",
      "选中 A2:E14，按“销售金额（元）”列从高到低排序（整行一起移动）。",
      "选中 A2:E14，开启筛选，只显示“销售金额（元）”不低于 150 的记录。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。最后完成筛选。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-15-校园农场蔬菜义卖-素材.xlsx",
        "filename": "excel-15-校园农场蔬菜义卖-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-15-校园农场蔬菜义卖-参考答案.xlsx",
        "filename": "excel-15-校园农场蔬菜义卖-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3*D3"
        }
      ],
      "expected": [
        [
          "“销售金额（元）”最高",
          "水杯（600）"
        ],
        [
          "“销售金额（元）”最低",
          "书签（50）"
        ],
        [
          "筛选结果",
          "“销售金额（元）”不低于 150 的记录 7 条"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-cultural-sale",
    "no": "36",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "校园文创产品义卖",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“校园文创产品义卖”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3*D3，向下填充至 E14，计算“销售金额（元）”。",
      "选中 A2:E14，按“销售金额（元）”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“文创产品销售额对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-16-校园文创产品义卖-素材.xlsx",
        "filename": "excel-16-校园文创产品义卖-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-16-校园文创产品义卖-参考答案.xlsx",
        "filename": "excel-16-校园文创产品义卖-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3*D3"
        }
      ],
      "expected": [
        [
          "“销售金额（元）”最高",
          "鼠标垫（270）"
        ],
        [
          "“销售金额（元）”最低",
          "书签（20）"
        ],
        [
          "图表",
          "文创产品销售额对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-club-purchase",
    "no": "37",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "社团物资采购",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“社团物资采购”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3*D3，向下填充至 E14，计算“采购金额（元）”。",
      "选中 A2:E14，按“采购金额（元）”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“社团物资采购金额对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-17-社团物资采购-素材.xlsx",
        "filename": "excel-17-社团物资采购-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-17-社团物资采购-参考答案.xlsx",
        "filename": "excel-17-社团物资采购-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3*D3"
        }
      ],
      "expected": [
        [
          "“采购金额（元）”最高",
          "鼠标垫（300）"
        ],
        [
          "“采购金额（元）”最低",
          "台灯（30）"
        ],
        [
          "图表",
          "社团物资采购金额对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-lab-supplies",
    "no": "38",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "实验耗材领用统计",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“实验耗材领用统计”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽。",
      "在 E3 输入公式 =C3*D3，向下填充至 E14，计算“领用金额（元）”。",
      "选中 A2:E14，按“领用金额（元）”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“实验耗材领用金额对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-18-实验耗材领用统计-素材.xlsx",
        "filename": "excel-18-实验耗材领用统计-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-18-实验耗材领用统计-参考答案.xlsx",
        "filename": "excel-18-实验耗材领用统计-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=C3*D3"
        }
      ],
      "expected": [
        [
          "“领用金额（元）”最高",
          "台灯（342）"
        ],
        [
          "“领用金额（元）”最低",
          "钥匙扣（32）"
        ],
        [
          "图表",
          "实验耗材领用金额对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-morning-run",
    "no": "39",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "跑操出勤率统计",
    "tagline": "合并居中 · 基础格式 · 排序 · 图表",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并制作图表。",
    "scenario": "学校整理了“跑操出勤率统计”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序和图表。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽；E3:E14 设置为百分比格式（1 位小数）。",
      "在 E3 输入公式 =D3/C3，向下填充至 E14，计算“出勤率”。",
      "选中 A2:E14，按“出勤率”列从高到低排序（整行一起移动）。",
      "以 B 列和 E 列的数据为源，插入簇状柱形图，标题为“班级跑操出勤率对比”，并显示数据标签。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。再到空白区域插入指定图表并设置标题与数据标签。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-19-跑操出勤率统计-素材.xlsx",
        "filename": "excel-19-跑操出勤率统计-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-19-跑操出勤率统计-参考答案.xlsx",
        "filename": "excel-19-跑操出勤率统计-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=D3/C3"
        }
      ],
      "expected": [
        [
          "“出勤率”最高",
          "高一8班（95.7%）"
        ],
        [
          "“出勤率”最低",
          "高一2班（63.6%）"
        ],
        [
          "图表",
          "班级跑操出勤率对比（簇状柱形图）"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "excel-reading-checkin",
    "no": "40",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "阅读打卡完成率",
    "tagline": "合并居中 · 基础格式 · 排序 · 筛选",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "按考试风格完成：标题合并居中、格式调整、简单公式、排序并筛选记录。",
    "scenario": "学校整理了“阅读打卡完成率”的 12 条记录。请按“操作要求”完成标题格式、数据格式、公式、排序与筛选。",
    "checkpoints": [
      "将 A1:E1 合并居中，标题字体设为黑体、16 号、加粗，并填充浅绿色。",
      "将 A2:E14 设置为水平居中，并适当调整列宽；E3:E14 设置为百分比格式（1 位小数）。",
      "在 E3 输入公式 =D3/C3，向下填充至 E14，计算“完成率”。",
      "选中 A2:E14，按“完成率”列从高到低排序（整行一起移动）。",
      "选中 A2:E14，开启筛选，只显示“完成率”不低于 0.9 的记录。"
    ],
    "guide": [
      "下载素材，先另存为自己的工作簿。",
      "选中 A1:E1 → 合并居中 → 设置字体、字号、加粗、填充色。",
      "设置数据区水平居中和数字格式；在 E3 输入公式并向下填充。",
      "选中 A2:E14，按 E 列降序排序，整行一起移动。最后完成筛选。"
    ],
    "hints": [
      "合并标题前先选中 A1:E1 这 5 个单元格；合并后只保留 A1 的内容。",
      "排序时一定先选中 A2:E14 整个数据区，不要只选中一列。",
      "公式写好检查括号和英文逗号，再拖动填充柄。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-20-阅读打卡完成率-素材.xlsx",
        "filename": "excel-20-阅读打卡完成率-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-20-阅读打卡完成率-参考答案.xlsx",
        "filename": "excel-20-阅读打卡完成率-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E3",
          "formula": "=D3/C3"
        }
      ],
      "expected": [
        [
          "“完成率”最高",
          "高一4班（100.0%）"
        ],
        [
          "“完成率”最低",
          "高一2班（61.9%）"
        ],
        [
          "筛选结果",
          "“完成率”不低于 0.9 的记录 5 条"
        ]
      ],
      "extra": "参考答案中已合并 A1:E1、设置格式、填充 E 列公式并排序。"
    }
  },
  {
    "id": "access-trains",
    "no": "41",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "车次信息管理",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“车次信息管理”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“车次信息”工作表导入数据库，勾选“第一行包含列标题”，表名设为“车次信息”。",
      "在“车次信息”表中，将“车次编号”字段设为主键。",
      "将“出发站”字段的字段大小改为 10。",
      "在“最低票价”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“车次编号”为“G2046”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-01-车次信息管理-数据源.xlsx",
        "filename": "access-01-车次信息管理-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-01-车次信息管理-操作参考答案.txt",
        "filename": "access-01-车次信息管理-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“车次信息”工作表，勾选“第一行包含列标题”，表名设为“车次信息”。",
        "打开“车次信息”表的设计视图，选中“车次编号”字段，单击“主键”按钮。",
        "选中“出发站”字段，在下方“字段属性”的“字段大小”中输入 10。",
        "在设计视图中选中“最低票价”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“车次编号”为“G2046”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "车次编号"
        ],
        [
          "修改后的字段大小",
          "出发站：10"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-club",
    "no": "42",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "社团报名管理",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“社团报名管理”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“社团报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“社团报名”。",
      "在“社团报名”表中，将“报名编号”字段设为主键。",
      "将“社团名称”字段的字段大小改为 20。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“报名编号”为“B07”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-02-社团报名管理-数据源.xlsx",
        "filename": "access-02-社团报名管理-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-02-社团报名管理-操作参考答案.txt",
        "filename": "access-02-社团报名管理-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“社团报名”工作表，勾选“第一行包含列标题”，表名设为“社团报名”。",
        "打开“社团报名”表的设计视图，选中“报名编号”字段，单击“主键”按钮。",
        "选中“社团名称”字段，在下方“字段属性”的“字段大小”中输入 20。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“报名编号”为“B07”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "报名编号"
        ],
        [
          "修改后的字段大小",
          "社团名称：20"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-library",
    "no": "43",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "图书借阅管理",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“图书借阅管理”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“图书借阅”工作表导入数据库，勾选“第一行包含列标题”，表名设为“图书借阅”。",
      "在“图书借阅”表中，将“借阅编号”字段设为主键。",
      "将“读者姓名”字段的字段大小改为 12。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“借阅编号”为“L08”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-03-图书借阅管理-数据源.xlsx",
        "filename": "access-03-图书借阅管理-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-03-图书借阅管理-操作参考答案.txt",
        "filename": "access-03-图书借阅管理-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“图书借阅”工作表，勾选“第一行包含列标题”，表名设为“图书借阅”。",
        "打开“图书借阅”表的设计视图，选中“借阅编号”字段，单击“主键”按钮。",
        "选中“读者姓名”字段，在下方“字段属性”的“字段大小”中输入 12。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“借阅编号”为“L08”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "借阅编号"
        ],
        [
          "修改后的字段大小",
          "读者姓名：12"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-volunteer",
    "no": "44",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "志愿服务管理",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“志愿服务管理”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“志愿服务记录”工作表导入数据库，勾选“第一行包含列标题”，表名设为“志愿服务记录”。",
      "在“志愿服务记录”表中，将“记录编号”字段设为主键。",
      "将“姓名”字段的字段大小改为 12。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R07”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-04-志愿服务管理-数据源.xlsx",
        "filename": "access-04-志愿服务管理-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-04-志愿服务管理-操作参考答案.txt",
        "filename": "access-04-志愿服务管理-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“志愿服务记录”工作表，勾选“第一行包含列标题”，表名设为“志愿服务记录”。",
        "打开“志愿服务记录”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“姓名”字段，在下方“字段属性”的“字段大小”中输入 12。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R07”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "姓名：12"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-sports-meet",
    "no": "45",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "校运会报名",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“校运会报名”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“校运会报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“校运会报名”。",
      "在“校运会报名”表中，将“记录编号”字段设为主键。",
      "将“项目”字段的字段大小改为 20。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R08”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-05-校运会报名-数据源.xlsx",
        "filename": "access-05-校运会报名-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-05-校运会报名-操作参考答案.txt",
        "filename": "access-05-校运会报名-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“校运会报名”工作表，勾选“第一行包含列标题”，表名设为“校运会报名”。",
        "打开“校运会报名”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“项目”字段，在下方“字段属性”的“字段大小”中输入 20。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R08”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "项目：20"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-lab-booking",
    "no": "46",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "实验室预约",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“实验室预约”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“实验预约”工作表导入数据库，勾选“第一行包含列标题”，表名设为“实验预约”。",
      "在“实验预约”表中，将“记录编号”字段设为主键。",
      "将“状态”字段的字段大小改为 10。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R04”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-06-实验室预约-数据源.xlsx",
        "filename": "access-06-实验室预约-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-06-实验室预约-操作参考答案.txt",
        "filename": "access-06-实验室预约-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“实验预约”工作表，勾选“第一行包含列标题”，表名设为“实验预约”。",
        "打开“实验预约”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“状态”字段，在下方“字段属性”的“字段大小”中输入 10。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R04”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "状态：10"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-computer-room",
    "no": "47",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "机房预约",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“机房预约”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“机房预约”工作表导入数据库，勾选“第一行包含列标题”，表名设为“机房预约”。",
      "在“机房预约”表中，将“记录编号”字段设为主键。",
      "将“姓名”字段的字段大小改为 12。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R05”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-07-机房预约-数据源.xlsx",
        "filename": "access-07-机房预约-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-07-机房预约-操作参考答案.txt",
        "filename": "access-07-机房预约-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“机房预约”工作表，勾选“第一行包含列标题”，表名设为“机房预约”。",
        "打开“机房预约”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“姓名”字段，在下方“字段属性”的“字段大小”中输入 12。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R05”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "姓名：12"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-pe-course",
    "no": "48",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "体育选课",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“体育选课”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“体育选课”工作表导入数据库，勾选“第一行包含列标题”，表名设为“体育选课”。",
      "在“体育选课”表中，将“记录编号”字段设为主键。",
      "将“项目”字段的字段大小改为 20。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R06”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-08-体育选课-数据源.xlsx",
        "filename": "access-08-体育选课-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-08-体育选课-操作参考答案.txt",
        "filename": "access-08-体育选课-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“体育选课”工作表，勾选“第一行包含列标题”，表名设为“体育选课”。",
        "打开“体育选课”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“项目”字段，在下方“字段属性”的“字段大小”中输入 20。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R06”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "项目：20"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-lecture",
    "no": "49",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "讲座报名",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“讲座报名”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“讲座报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“讲座报名”。",
      "在“讲座报名”表中，将“记录编号”字段设为主键。",
      "将“状态”字段的字段大小改为 10。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R07”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-09-讲座报名-数据源.xlsx",
        "filename": "access-09-讲座报名-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-09-讲座报名-操作参考答案.txt",
        "filename": "access-09-讲座报名-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“讲座报名”工作表，勾选“第一行包含列标题”，表名设为“讲座报名”。",
        "打开“讲座报名”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“状态”字段，在下方“字段属性”的“字段大小”中输入 10。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R07”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "状态：10"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-study-tour",
    "no": "50",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "研学活动报名",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“研学活动报名”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“研学报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“研学报名”。",
      "在“研学报名”表中，将“记录编号”字段设为主键。",
      "将“姓名”字段的字段大小改为 12。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R08”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-10-研学活动报名-数据源.xlsx",
        "filename": "access-10-研学活动报名-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-10-研学活动报名-操作参考答案.txt",
        "filename": "access-10-研学活动报名-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“研学报名”工作表，勾选“第一行包含列标题”，表名设为“研学报名”。",
        "打开“研学报名”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“姓名”字段，在下方“字段属性”的“字段大小”中输入 12。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R08”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "姓名：12"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-book-club",
    "no": "51",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "读书会报名",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“读书会报名”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“读书会报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“读书会报名”。",
      "在“读书会报名”表中，将“记录编号”字段设为主键。",
      "将“项目”字段的字段大小改为 20。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R04”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-11-读书会报名-数据源.xlsx",
        "filename": "access-11-读书会报名-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-11-读书会报名-操作参考答案.txt",
        "filename": "access-11-读书会报名-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“读书会报名”工作表，勾选“第一行包含列标题”，表名设为“读书会报名”。",
        "打开“读书会报名”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“项目”字段，在下方“字段属性”的“字段大小”中输入 20。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R04”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "项目：20"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-club-selection",
    "no": "52",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "社团选课",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“社团选课”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“社团选课”工作表导入数据库，勾选“第一行包含列标题”，表名设为“社团选课”。",
      "在“社团选课”表中，将“记录编号”字段设为主键。",
      "将“状态”字段的字段大小改为 10。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R05”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-12-社团选课-数据源.xlsx",
        "filename": "access-12-社团选课-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-12-社团选课-操作参考答案.txt",
        "filename": "access-12-社团选课-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“社团选课”工作表，勾选“第一行包含列标题”，表名设为“社团选课”。",
        "打开“社团选课”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“状态”字段，在下方“字段属性”的“字段大小”中输入 10。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R05”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "状态：10"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-shuttle",
    "no": "53",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "校车预约",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“校车预约”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“校车预约”工作表导入数据库，勾选“第一行包含列标题”，表名设为“校车预约”。",
      "在“校车预约”表中，将“记录编号”字段设为主键。",
      "将“姓名”字段的字段大小改为 12。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R06”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-13-校车预约-数据源.xlsx",
        "filename": "access-13-校车预约-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-13-校车预约-操作参考答案.txt",
        "filename": "access-13-校车预约-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“校车预约”工作表，勾选“第一行包含列标题”，表名设为“校车预约”。",
        "打开“校车预约”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“姓名”字段，在下方“字段属性”的“字段大小”中输入 12。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R06”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "姓名：12"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-canteen",
    "no": "54",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "食堂帮厨",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“食堂帮厨”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“帮厨报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“帮厨报名”。",
      "在“帮厨报名”表中，将“记录编号”字段设为主键。",
      "将“岗位”字段的字段大小改为 20。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R07”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-14-食堂帮厨-数据源.xlsx",
        "filename": "access-14-食堂帮厨-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-14-食堂帮厨-操作参考答案.txt",
        "filename": "access-14-食堂帮厨-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“帮厨报名”工作表，勾选“第一行包含列标题”，表名设为“帮厨报名”。",
        "打开“帮厨报名”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“岗位”字段，在下方“字段属性”的“字段大小”中输入 20。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R07”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "岗位：20"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-singing",
    "no": "55",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "校园歌手赛",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“校园歌手赛”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“歌手赛报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“歌手赛报名”。",
      "在“歌手赛报名”表中，将“记录编号”字段设为主键。",
      "将“状态”字段的字段大小改为 10。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R08”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-15-校园歌手赛-数据源.xlsx",
        "filename": "access-15-校园歌手赛-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-15-校园歌手赛-操作参考答案.txt",
        "filename": "access-15-校园歌手赛-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“歌手赛报名”工作表，勾选“第一行包含列标题”，表名设为“歌手赛报名”。",
        "打开“歌手赛报名”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“状态”字段，在下方“字段属性”的“字段大小”中输入 10。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R08”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "状态：10"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-painting",
    "no": "56",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "书画比赛",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“书画比赛”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“书画赛报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“书画赛报名”。",
      "在“书画赛报名”表中，将“记录编号”字段设为主键。",
      "将“姓名”字段的字段大小改为 12。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R04”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-16-书画比赛-数据源.xlsx",
        "filename": "access-16-书画比赛-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-16-书画比赛-操作参考答案.txt",
        "filename": "access-16-书画比赛-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“书画赛报名”工作表，勾选“第一行包含列标题”，表名设为“书画赛报名”。",
        "打开“书画赛报名”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“姓名”字段，在下方“字段属性”的“字段大小”中输入 12。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R04”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "姓名：12"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-coding",
    "no": "57",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "程序设计比赛",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“程序设计比赛”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“编程赛报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“编程赛报名”。",
      "在“编程赛报名”表中，将“记录编号”字段设为主键。",
      "将“语言”字段的字段大小改为 20。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R05”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-17-程序设计比赛-数据源.xlsx",
        "filename": "access-17-程序设计比赛-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-17-程序设计比赛-操作参考答案.txt",
        "filename": "access-17-程序设计比赛-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“编程赛报名”工作表，勾选“第一行包含列标题”，表名设为“编程赛报名”。",
        "打开“编程赛报名”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“语言”字段，在下方“字段属性”的“字段大小”中输入 20。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R05”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "语言：20"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-library-buy",
    "no": "58",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "图书采购需求",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“图书采购需求”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“图书采购需求”工作表导入数据库，勾选“第一行包含列标题”，表名设为“图书采购需求”。",
      "在“图书采购需求”表中，将“记录编号”字段设为主键。",
      "将“状态”字段的字段大小改为 10。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R06”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-18-图书采购需求-数据源.xlsx",
        "filename": "access-18-图书采购需求-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-18-图书采购需求-操作参考答案.txt",
        "filename": "access-18-图书采购需求-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“图书采购需求”工作表，勾选“第一行包含列标题”，表名设为“图书采购需求”。",
        "打开“图书采购需求”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“状态”字段，在下方“字段属性”的“字段大小”中输入 10。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R06”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "状态：10"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-innovation",
    "no": "59",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "科技创新大赛",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“科技创新大赛”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“科创赛报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“科创赛报名”。",
      "在“科创赛报名”表中，将“记录编号”字段设为主键。",
      "将“姓名”字段的字段大小改为 12。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R07”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-19-科技创新大赛-数据源.xlsx",
        "filename": "access-19-科技创新大赛-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-19-科技创新大赛-操作参考答案.txt",
        "filename": "access-19-科技创新大赛-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“科创赛报名”工作表，勾选“第一行包含列标题”，表名设为“科创赛报名”。",
        "打开“科创赛报名”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“姓名”字段，在下方“字段属性”的“字段大小”中输入 12。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R07”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "姓名：12"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  },
  {
    "id": "access-mental-health",
    "no": "60",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "心理健康活动",
    "tagline": "导入表 · 主键 · 字段属性 · 删除记录",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "按合格考常见操作步骤：导入工作表、设置主键、修改字段大小、添加“备注”字段并删除一条记录。",
    "scenario": "学校整理了“心理健康活动”的数据。请从空白 Access 数据库开始，按操作要求导入并完成表结构修改。",
    "checkpoints": [
      "新建空白 Access 数据库。将素材工作簿中的“心理活动报名”工作表导入数据库，勾选“第一行包含列标题”，表名设为“心理活动报名”。",
      "在“心理活动报名”表中，将“记录编号”字段设为主键。",
      "将“活动”字段的字段大小改为 20。",
      "在“状态”字段的后面添加新字段“备注”，数据类型设置为“长文本”。",
      "删除“记录编号”为“R08”的记录，保存数据库。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "通过“外部数据”导入素材工作簿中的指定工作表，勾选“第一行包含列标题”。",
      "按操作要求依次完成主键、字段大小、添加字段和删除记录，最后保存。"
    ],
    "hints": [
      "导入 Excel 数据时一定要勾选“第一行包含列标题”，否则字段名会变成 F1、F2……。",
      "“字段大小”是文本字段的属性，在表设计视图下方的“字段属性”中修改。",
      "删除的是整条记录；不要只清除某一个单元格。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-20-心理健康活动-数据源.xlsx",
        "filename": "access-20-心理健康活动-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载操作步骤参考答案 .txt",
        "href": "assets/labs/access/access-20-心理健康活动-操作参考答案.txt",
        "filename": "access-20-心理健康活动-操作参考答案.txt"
      }
    ],
    "solution": {
      "steps": [
        "新建空白 Access 数据库并保存；通过“外部数据 → 新数据源 → 从文件 → Excel”导入素材工作簿中的“心理活动报名”工作表，勾选“第一行包含列标题”，表名设为“心理活动报名”。",
        "打开“心理活动报名”表的设计视图，选中“记录编号”字段，单击“主键”按钮。",
        "选中“活动”字段，在下方“字段属性”的“字段大小”中输入 20。",
        "在设计视图中选中“状态”的下一行，字段名称填“备注”，数据类型选“长文本”。",
        "保存设计更改，打开数据表视图，找到“记录编号”为“R08”的记录，选中整行后删除，保存数据库。"
      ],
      "expected": [
        [
          "删除前记录数",
          "12 条"
        ],
        [
          "删除后记录数",
          "11 条"
        ],
        [
          "主键",
          "记录编号"
        ],
        [
          "修改后的字段大小",
          "活动：20"
        ],
        [
          "新字段",
          "备注（长文本）"
        ]
      ]
    }
  }
];
})();
