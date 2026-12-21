/* 信考通 · 上机操作题（考试风格重做题库）
 * 60 道：Python / Excel / Access 各 20 道。
 * Python 程序填空；Excel 合并居中/格式/简单公式/排序筛选/图表；Access 表结构基础操作。
 */
(function () {
  const XXK = window.XXK;
  XXK.labs = [
  {
    "id": "py-score",
    "no": "01",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "成绩统计",
    "tagline": "5 个输出，一一算对 · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "给你 8 名同学的信息技术模拟成绩，用 Python 算总分、平均分、优秀人数、最高分和最低分。",
    "scenario": "某次信息技术模拟测试后，老师拿到了 8 名同学的成绩：88、76、92、58、95、81、67、90。请你补全程序，输出这组成绩的统计结果。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "总分：647",
      "平均分：80.9（保留 1 位小数）",
      "优秀人数：3",
      "最高分：95",
      "最低分：58"
    ],
    "guide": [
      "读题，确认 scores 里有 8 个成绩，不要改动数据。",
      "用 sum(scores) 算总分，再用 print() 按“总分：<结果>”输出。",
      "用“总分 ÷ 人数”算平均分；输出时用 f-string 的 :.1f 或格式化保留 1 位小数。",
      "用循环或生成式统计 90 分及以上的人数。",
      "用 max()、min() 求最高分、最低分，逐行输出。"
    ],
    "hints": [
      "平均分要用 `/`，不要用整除 `//`。",
      "人数是 len(scores)；90 分及以上写作 s >= 90。",
      "输出格式要一模一样：中文冒号、标签名和顺序都不能错。",
      "可以把总分先存到变量里，平均分直接用它来算。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "总分：647",
        "平均分：80.9（保留 1 位小数）",
        "优秀人数：3",
        "最高分：95",
        "最低分：58"
      ],
      "expected": [
        "总分：647",
        "平均分：80.9",
        "优秀人数：3",
        "最高分：95",
        "最低分：58"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "总分：647\n平均分：80.9\n优秀人数：3\n最高分：95\n最低分：58",
    "fileLabel": "python-01-成绩统计.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-01-成绩统计.py",
        "filename": "python-01-成绩统计.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-01-成绩统计-参考答案.py",
        "filename": "python-01-成绩统计-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nscores = [88, 76, 92, 58, 95, 81, 67, 90]\n\ntotal = ①\nprint(f\"总分：{total}\")\n\navg = ②\nprint(f\"平均分：{avg:.1f}\")\n\nexcellent = sum(1 for s in scores if ③)\nprint(f\"优秀人数：{excellent}\")\n\nprint(f\"最高分：{④}\")\nprint(f\"最低分：{⑤}\")\n",
    "answerCode": "scores = [88, 76, 92, 58, 95, 81, 67, 90]\n\ntotal = sum(scores)\nprint(f\"总分：{total}\")\n\navg = total / len(scores)\nprint(f\"平均分：{avg:.1f}\")\n\nexcellent = sum(1 for s in scores if s >= 90)\nprint(f\"优秀人数：{excellent}\")\n\nprint(f\"最高分：{max(scores)}\")\nprint(f\"最低分：{min(scores)}\")\n"
  },
  {
    "id": "py-prime",
    "no": "02",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "素数统计",
    "tagline": "循环 + 判断，找出 21 个素数 · 程序填空",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "找出 100～200 之间（含 100 和 200）的所有素数，从小到大每行输出一个，最后统计个数。",
    "scenario": "数学兴趣小组想统计 100～200 之间的素数。请你编写程序：找出所有素数，从小到大每行输出一个，最后一行输出素数个数。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "程序能正常运行并产生输出",
      "找出 100～200 内全部 21 个素数，一个不少、一个不多",
      "从小到大、每行输出一个素数",
      "最后一行输出：素数个数：21",
      "代码中使用了循环和条件判断"
    ],
    "guide": [
      "用 for n in range(100, 201) 逐个检查候选数。",
      "对每个 n，先用一个标记变量表示“暂时是素数”，再用 i 从 2 开始试除。",
      "发现 n % i == 0 时，把标记改为 False 并立刻 break。",
      "检查完后如果标记仍为 True，就把 n 加入列表并输出。",
      "所有素数输出完后，再用一行输出素数个数。"
    ],
    "hints": [
      "试除可以只到 int(n ** 0.5) + 1，不必一直试到 n - 1。",
      "1 不是素数；这道题的范围从 100 开始，所以不用处理 1。",
      "break 只跳出内层试除循环，不要跳出外层枚举循环。",
      "先收集素数列表再统一输出，最容易控制“每行一个”和“最后一行个数”。"
    ],
    "expectedOutput": "101\n103\n107\n109\n113\n127\n131\n137\n139\n149\n151\n157\n163\n167\n173\n179\n181\n191\n193\n197\n199\n素数个数：21",
    "fileLabel": "python-02-素数统计.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-02-素数统计.py",
        "filename": "python-02-素数统计.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-02-素数统计-参考答案.py",
        "filename": "python-02-素数统计-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nprimes = []\n\nfor n in ①:\n    is_prime = True\n    for i in ②:\n        if ③:\n            ④\n            break\n    ⑤\n        primes.append(n)\n\nfor p in primes:\n    print(p)\nprint(f\"素数个数：{len(primes)}\")\n",
    "answerCode": "primes = []\n\nfor n in range(100, 201):\n    is_prime = True\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            is_prime = False\n            break\n    if is_prime:\n        primes.append(n)\n\nfor p in primes:\n    print(p)\nprint(f\"素数个数：{len(primes)}\")\n"
  },
  {
    "id": "py-perfect",
    "no": "03",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "完数",
    "tagline": "循环试因子：6、28、496 · 程序填空",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "找出 1～1000 以内的所有完数，统计个数并报告最大完数。",
    "scenario": "一个自然数恰好等于它所有真因子（不包括它本身）之和，这个数就叫“完数”。例如 6 = 1 + 2 + 3。请找出 1～1000（含 1 和 1000）之间的全部完数。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第一行：6",
      "第二行：28",
      "第三行：496",
      "第四行：完数个数：3",
      "第五行：最大完数：496"
    ],
    "guide": [
      "对 1～1000 的每个数 n，枚举 1 到 n-1 的因子。",
      "能整除 n 的因子累加到一个变量 s。",
      "如果 s == n，就认定为完数并加入列表。",
      "按格式输出每个完数、完数个数和最大完数。"
    ],
    "hints": [
      "1 没有真因子，s 为 0；枚举时注意循环范围。",
      "先收集到列表再输出，最后一行可以直接用 max(perfect)。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第一行：6",
        "第二行：28",
        "第三行：496",
        "第四行：完数个数：3",
        "第五行：最大完数：496"
      ],
      "expected": [
        "6",
        "28",
        "496",
        "完数个数：3",
        "最大完数：496"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "6\n28\n496\n完数个数：3\n最大完数：496",
    "fileLabel": "python-03-完数.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-03-完数.py",
        "filename": "python-03-完数.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-03-完数-参考答案.py",
        "filename": "python-03-完数-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nperfect = []\nfor n in ①:\n    s = 0\n    for i in ②:\n        ③\n            s += i\n    ④\n        ⑤\n\nfor x in perfect:\n    print(x)\nprint(f\"完数个数：{len(perfect)}\")\nprint(f\"最大完数：{max(perfect)}\")\n",
    "answerCode": "perfect = []\nfor n in range(1, 1001):\n    s = 0\n    for i in range(1, n):\n        if n % i == 0:\n            s += i\n    if s == n:\n        perfect.append(n)\n\nfor x in perfect:\n    print(x)\nprint(f\"完数个数：{len(perfect)}\")\nprint(f\"最大完数：{max(perfect)}\")\n"
  },
  {
    "id": "py-narcissistic",
    "no": "04",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "水仙花数",
    "tagline": "三位数各位立方和 · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "找出全部三位水仙花数，每行一个并按从小到大输出，最后统计个数。",
    "scenario": "一个三位数如果等于它各位数字的立方和，就称为“水仙花数”，例如 153 = 1³ + 5³ + 3³。请找出所有三位水仙花数。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第一行：153",
      "第二行：370",
      "第三行：371",
      "第四行：407",
      "第五行：水仙花数个数：4"
    ],
    "guide": [
      "枚举 100～999 的每个三位数。",
      "用 // 和 % 分别取出百位、十位、个位数字。",
      "把三个数字的立方相加，与原数比较。",
      "相等就输出；最后输出水仙花数个数。"
    ],
    "hints": [
      "百位 = n // 100，十位 = n // 10 % 10，个位 = n % 10。",
      "乘方可以用 a ** 3 或 a * a * a。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第一行：153",
        "第二行：370",
        "第三行：371",
        "第四行：407",
        "第五行：水仙花数个数：4"
      ],
      "expected": [
        "153",
        "370",
        "371",
        "407",
        "水仙花数个数：4"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "153\n370\n371\n407\n水仙花数个数：4",
    "fileLabel": "python-04-水仙花数.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-04-水仙花数.py",
        "filename": "python-04-水仙花数.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-04-水仙花数-参考答案.py",
        "filename": "python-04-水仙花数-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nflowers = []\nfor n in ①:\n    a = ②\n    b = ③\n    c = ④\n    if ⑤:\n        flowers.append(n)\n\nfor x in flowers:\n    print(x)\nprint(f\"水仙花数个数：{len(flowers)}\")\n",
    "answerCode": "flowers = []\nfor n in range(100, 1000):\n    a = n // 100\n    b = n // 10 % 10\n    c = n % 10\n    if a ** 3 + b ** 3 + c ** 3 == n:\n        flowers.append(n)\n\nfor x in flowers:\n    print(x)\nprint(f\"水仙花数个数：{len(flowers)}\")\n"
  },
  {
    "id": "py-fib",
    "no": "05",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "斐波那契数列",
    "tagline": "前两项为 1、1 · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "生成斐波那契数列前 10 项，求第 10 项、前 10 项和、偶数个数和最大项，并输出整列。",
    "scenario": "斐波那契数列的前两项都是 1，从第 3 项起，每一项等于前两项之和。请生成前 10 项，完成指定输出。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第10项：55",
      "前10项和：143",
      "偶数个数：3",
      "最大项：55",
      "前10项：1 1 2 3 5 8 13 21 34 55"
    ],
    "guide": [
      "从列表 [1, 1] 开始。",
      "用循环补到 10 项：每次追加最后两项之和。",
      "用下标 / sum / len / max 等求值。",
      "按题目给定的五种格式逐行输出。"
    ],
    "hints": [
      "若 fib 长度为 i，新项是 fib[i-1] + fib[i-2]。",
      "偶数个数可用 sum(1 for x in fib if x % 2 == 0)。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第10项：55",
        "前10项和：143",
        "偶数个数：3",
        "最大项：55",
        "前10项：1 1 2 3 5 8 13 21 34 55"
      ],
      "expected": [
        "第10项：55",
        "前10项和：143",
        "偶数个数：3",
        "最大项：55",
        "前10项：1 1 2 3 5 8 13 21 34 55"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "第10项：55\n前10项和：143\n偶数个数：3\n最大项：55\n前10项：1 1 2 3 5 8 13 21 34 55",
    "fileLabel": "python-05-斐波那契数列.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-05-斐波那契数列.py",
        "filename": "python-05-斐波那契数列.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-05-斐波那契数列-参考答案.py",
        "filename": "python-05-斐波那契数列-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nfib = [1, 1]\nfor i in ②:\n    fib.append(①)\n\nprint(f\"第10项：{fib[-1]}\")\nprint(f\"前10项和：{sum(fib)}\")\nprint(f\"偶数个数：{③}\")\nprint(f\"最大项：{④}\")\nprint(\"前10项：\" + ⑤)\n",
    "answerCode": "fib = [1, 1]\nfor i in range(2, 10):\n    fib.append(fib[i - 1] + fib[i - 2])\n\nprint(f\"第10项：{fib[-1]}\")\nprint(f\"前10项和：{sum(fib)}\")\nprint(f\"偶数个数：{sum(1 for x in fib if x % 2 == 0)}\")\nprint(f\"最大项：{max(fib)}\")\nprint(\"前10项：\" + \" \".join(map(str, fib)))\n"
  },
  {
    "id": "py-temp",
    "no": "06",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "摄氏温度转换",
    "tagline": "F = C × 9 ÷ 5 + 32 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "把 5 个摄氏度转换成华氏度：每个转换结果保留 1 位小数。",
    "scenario": "物理小组记录了 0、10、20、30、40 五个摄氏度值。请用公式 F = C × 9 ÷ 5 + 32 换算成华氏度，并逐行输出。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "0摄氏度=32.0华氏度",
      "10摄氏度=50.0华氏度",
      "20摄氏度=68.0华氏度",
      "30摄氏度=86.0华氏度",
      "40摄氏度=104.0华氏度"
    ],
    "guide": [
      "准备列表 [0, 10, 20, 30, 40]。",
      "对每个 C 计算 F = C * 9 / 5 + 32。",
      "用 f-string 的 :.1f 把 F 保留 1 位小数。",
      "每行输出：{C}摄氏度={F}华氏度。"
    ],
    "hints": [
      "Python 的 / 是小数除法，不要写 //。",
      "输出中的摄氏度、华氏度是中文，等号两边不要加空格。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "0摄氏度=32.0华氏度",
        "10摄氏度=50.0华氏度",
        "20摄氏度=68.0华氏度",
        "30摄氏度=86.0华氏度",
        "40摄氏度=104.0华氏度"
      ],
      "expected": [
        "0摄氏度=32.0华氏度",
        "10摄氏度=50.0华氏度",
        "20摄氏度=68.0华氏度",
        "30摄氏度=86.0华氏度",
        "40摄氏度=104.0华氏度"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "0摄氏度=32.0华氏度\n10摄氏度=50.0华氏度\n20摄氏度=68.0华氏度\n30摄氏度=86.0华氏度\n40摄氏度=104.0华氏度",
    "fileLabel": "python-06-摄氏温度转换.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-06-摄氏温度转换.py",
        "filename": "python-06-摄氏温度转换.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-06-摄氏温度转换-参考答案.py",
        "filename": "python-06-摄氏温度转换-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ncelsius = [0, 10, 20, 30, 40]\nfor c in celsius:\n    f = ①\n    print(f\"{c}摄氏度={f②}华氏度\")\n",
    "answerCode": "celsius = [0, 10, 20, 30, 40]\nfor c in celsius:\n    f = c * 9 / 5 + 32\n    print(f\"{c}摄氏度={f:.1f}华氏度\")\n"
  },
  {
    "id": "py-taxi",
    "no": "07",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "出租车计费",
    "tagline": "起步价 + 超出部分 · 程序填空",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "按“起步价 10 元（含 3 公里），超过 3 公里每公里 2.5 元”计算 5 个里程的费用。",
    "scenario": "某市出租车计费规则：行程不超过 3 公里收起步价 10 元；超过 3 公里的部分按每公里 2.5 元计费。请对里程 [2,3,5,8,12] 公里逐行输出费用。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "2公里：10.0元",
      "3公里：10.0元",
      "5公里：15.0元",
      "8公里：22.5元",
      "12公里：32.5元"
    ],
    "guide": [
      "遍历里程列表 [2, 3, 5, 8, 12]。",
      "若公里数 <= 3，费用为 10；否则为 10 + (公里数 - 3) * 2.5。",
      "每行按“<公里>公里：<费用>元”的格式输出，费用保留 1 位小数。"
    ],
    "hints": [
      "三条公里以内的费用都是 10.0 元。",
      "注意用 float 除法，最后用 f-string 的 :.1f 保留 1 位小数。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "2公里：10.0元",
        "3公里：10.0元",
        "5公里：15.0元",
        "8公里：22.5元",
        "12公里：32.5元"
      ],
      "expected": [
        "2公里：10.0元",
        "3公里：10.0元",
        "5公里：15.0元",
        "8公里：22.5元",
        "12公里：32.5元"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "2公里：10.0元\n3公里：10.0元\n5公里：15.0元\n8公里：22.5元\n12公里：32.5元",
    "fileLabel": "python-07-出租车计费.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-07-出租车计费.py",
        "filename": "python-07-出租车计费.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-07-出租车计费-参考答案.py",
        "filename": "python-07-出租车计费-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ndistances = [2, 3, 5, 8, 12]\nfor km in distances:\n    if ①:\n        fee = 10\n    else:\n        fee = ②\n    print(f\"{km}公里：{fee③}元\")\n",
    "answerCode": "distances = [2, 3, 5, 8, 12]\nfor km in distances:\n    if km <= 3:\n        fee = 10\n    else:\n        fee = 10 + (km - 3) * 2.5\n    print(f\"{km}公里：{fee:.1f}元\")\n"
  },
  {
    "id": "py-caesar",
    "no": "08",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "凯撒密码",
    "tagline": "大写字母向后移 3 位 · 程序填空",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "把 5 个大写单词每个字母向后移 3 位，Z 之后回到 A。",
    "scenario": "凯撒密码把字母表的每个字母向后移动固定位数。请实现向后移动 3 位的加密，对 HELLO、PYTHON、ABC、XYZ、NANJING 逐行输出密文。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "HELLO 的加密结果",
      "PYTHON 的加密结果",
      "ABC 的加密结果",
      "XYZ 的加密结果",
      "NANJING 的加密结果"
    ],
    "guide": [
      "写一个处理大写字母的函数：ord 取编码，减 A 的编码得到 0～25。",
      "加密后的编码 = (原位置 + 3) % 26 + ord('A')。",
      "遍历给定列表，每行输出一个加密结果。",
      "保持大写，Z 后循环回 A。"
    ],
    "hints": [
      "可用 chr(ord(ch) + 3) 处理一般情况，但 Z、Y、X 需要回到开头。",
      "NANJING 的每个字母都逐位移 3 位，例如 N → Q。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "HELLO 的加密结果",
        "PYTHON 的加密结果",
        "ABC 的加密结果",
        "XYZ 的加密结果",
        "NANJING 的加密结果"
      ],
      "expected": [
        "KHOOR",
        "SBWKRQ",
        "DEF",
        "ABC",
        "QDQMLQJ"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "KHOOR\nSBWKRQ\nDEF\nABC\nQDQMLQJ",
    "fileLabel": "python-08-凯撒密码.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-08-凯撒密码.py",
        "filename": "python-08-凯撒密码.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-08-凯撒密码-参考答案.py",
        "filename": "python-08-凯撒密码-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ndef encrypt(word):\n    ③\n    ②\n        result += chr(①)\n    return result\n\nwords = [\"HELLO\", \"PYTHON\", \"ABC\", \"XYZ\", \"NANJING\"]\nfor word in words:\n    print(encrypt(word))\n",
    "answerCode": "def encrypt(word):\n    result = \"\"\n    for ch in word:\n        result += chr((ord(ch) - ord(\"A\") + 3) % 26 + ord(\"A\"))\n    return result\n\nwords = [\"HELLO\", \"PYTHON\", \"ABC\", \"XYZ\", \"NANJING\"]\nfor word in words:\n    print(encrypt(word))\n"
  },
  {
    "id": "py-arithseq",
    "no": "09",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "等差数列",
    "tagline": "首项 3，公差 4 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "首项为 3、公差为 4 的等差数列，求第 10 项、第 20 项和前 20 项和等。",
    "scenario": "一个等差数列的首项是 3，公差是 4，共有 20 项。请分别求出第 10 项、第 20 项和前 20 项的和，并输出首项与公差。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第10项：39",
      "第20项：79",
      "前20项和：820",
      "首项：3",
      "公差：4"
    ],
    "guide": [
      "第 n 项：a1 + (n - 1) × d。",
      "前 n 项和：(首项 + 末项) × 项数 ÷ 2。",
      "按题目顺序输出五行：第10项、第20项、前20项和、首项、公差。"
    ],
    "hints": [
      "末项 a20 = 3 + (20-1)×4。",
      "前20项和 = 20 × (3 + 79) ÷ 2 = 820。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第10项：39",
        "第20项：79",
        "前20项和：820",
        "首项：3",
        "公差：4"
      ],
      "expected": [
        "第10项：39",
        "第20项：79",
        "前20项和：820",
        "首项：3",
        "公差：4"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "第10项：39\n第20项：79\n前20项和：820\n首项：3\n公差：4",
    "fileLabel": "python-09-等差数列.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-09-等差数列.py",
        "filename": "python-09-等差数列.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-09-等差数列-参考答案.py",
        "filename": "python-09-等差数列-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\na1 = 3\nd = 4\nn = 20\nprint(f\"第10项：{①}\")\nprint(f\"第20项：{②}\")\nprint(f\"前20项和：{③}\")\nprint(f\"首项：{a1}\")\nprint(f\"公差：{d}\")\n",
    "answerCode": "a1 = 3\nd = 4\nn = 20\nprint(f\"第10项：{a1 + 9 * d}\")\nprint(f\"第20项：{a1 + 19 * d}\")\nprint(f\"前20项和：{n * (a1 + (a1 + (n - 1) * d)) // 2}\")\nprint(f\"首项：{a1}\")\nprint(f\"公差：{d}\")\n"
  },
  {
    "id": "py-reverse",
    "no": "10",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "数字反转",
    "tagline": "倒着读，再判断回文 · 程序填空",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "对 4 个正整数求数字反转，判断它是否为回文数，并统计回文数个数。",
    "scenario": "把一个正整数的各位数字倒过来读，得到它的逆序数（去掉前导 0）。如果原数和逆序数相等，它就是回文数。请处理 12321、12345、1002、505。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "12321 的数字反转与判断",
      "12345 的数字反转与判断",
      "1002 的数字反转与判断",
      "505 的数字反转与判断",
      "回文数个数：2"
    ],
    "guide": [
      "将整数转成字符串，用切片 [::-1] 反转。",
      "用 int() 把反转后的字符串变回整数，去掉前导 0。",
      "比较原数与逆序数判断是否为回文数。",
      "逐行输出 4 条信息，最后输出回文数个数。"
    ],
    "hints": [
      "str(1002)[::-1] 是 '2001'；str(505)[::-1] 是 '505'。",
      "先 int() 再比较，避免前导 0 影响字符串比较。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "12321 的数字反转与判断",
        "12345 的数字反转与判断",
        "1002 的数字反转与判断",
        "505 的数字反转与判断",
        "回文数个数：2"
      ],
      "expected": [
        "12321→12321，是回文数",
        "12345→54321，不是回文数",
        "1002→2001，不是回文数",
        "505→505，是回文数",
        "回文数个数：2"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "12321→12321，是回文数\n12345→54321，不是回文数\n1002→2001，不是回文数\n505→505，是回文数\n回文数个数：2",
    "fileLabel": "python-10-数字反转.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-10-数字反转.py",
        "filename": "python-10-数字反转.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-10-数字反转-参考答案.py",
        "filename": "python-10-数字反转-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nnums = [12321, 12345, 1002, 505]\ncount = 0\nfor n in nums:\n    rev = ①\n    ok = ②\n    if ok:\n        ③\n    print(f\"{n}→{rev}，{'是' if ok else '不是'}回文数\")\nprint(f\"回文数个数：{count}\")\n",
    "answerCode": "nums = [12321, 12345, 1002, 505]\ncount = 0\nfor n in nums:\n    rev = int(str(n)[::-1])\n    ok = n == rev\n    if ok:\n        count += 1\n    print(f\"{n}→{rev}，{'是' if ok else '不是'}回文数\")\nprint(f\"回文数个数：{count}\")\n"
  },
  {
    "id": "py-grade-count",
    "no": "11",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "成绩等级统计",
    "tagline": "if/elif 分级 + 统计 · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "对 10 个成绩按优秀、良好、合格、待提高四级统计人数，并输出平均分。",
    "scenario": "某次信息技术模拟测试的 10 个成绩为：95、82、76、58、91、64、88、73、49、100。请按 ≥90 优秀、≥75 良好、≥60 合格、其余待提高 统计人数，并输出平均分（保留 1 位小数）。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第1行：优秀：3",
      "第2行：良好：3",
      "第3行：合格：2",
      "第4行：待提高：2",
      "第5行：平均分：77.6"
    ],
    "guide": [
      "遍历 scores 列表，用 if/elif/else 判断等级并分别计数。",
      "平均分用 sum(scores)/len(scores)，保留 1 位小数。",
      "按题目顺序输出四行人数，再输出平均分。"
    ],
    "hints": [
      "先判断最严格的条件（>=90），再判断 >=75 和 >=60。",
      "字典或四个变量都可以用来保存各等级人数。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：优秀：3",
        "第2行：良好：3",
        "第3行：合格：2",
        "第4行：待提高：2",
        "第5行：平均分：77.6"
      ],
      "expected": [
        "优秀：3",
        "良好：3",
        "合格：2",
        "待提高：2",
        "平均分：77.6"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "优秀：3\n良好：3\n合格：2\n待提高：2\n平均分：77.6",
    "fileLabel": "python-11-成绩等级统计.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-11-成绩等级统计.py",
        "filename": "python-11-成绩等级统计.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-11-成绩等级统计-参考答案.py",
        "filename": "python-11-成绩等级统计-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nscores = [95, 82, 76, 58, 91, 64, 88, 73, 49, 100]\nlevels = {\"优秀\": 0, \"良好\": 0, \"合格\": 0, \"待提高\": 0}\nfor s in scores:\n    if ①:\n        levels[\"优秀\"] += 1\n    elif ②:\n        levels[\"良好\"] += 1\n    elif ③:\n        levels[\"合格\"] += 1\n    else:\n        levels[\"待提高\"] += 1\nfor k in [\"优秀\", \"良好\", \"合格\", \"待提高\"]:\n    print(f\"{k}：{levels[k]}\")\nprint(f\"平均分：{④⑤}\")\n",
    "answerCode": "scores = [95, 82, 76, 58, 91, 64, 88, 73, 49, 100]\nlevels = {\"优秀\": 0, \"良好\": 0, \"合格\": 0, \"待提高\": 0}\nfor s in scores:\n    if s >= 90:\n        levels[\"优秀\"] += 1\n    elif s >= 75:\n        levels[\"良好\"] += 1\n    elif s >= 60:\n        levels[\"合格\"] += 1\n    else:\n        levels[\"待提高\"] += 1\nfor k in [\"优秀\", \"良好\", \"合格\", \"待提高\"]:\n    print(f\"{k}：{levels[k]}\")\nprint(f\"平均分：{sum(scores) / len(scores):.1f}\")\n"
  },
  {
    "id": "py-gcd-lcm",
    "no": "12",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "最大公约数与最小公倍数",
    "tagline": "辗转相除法 · 程序填空",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "对 5 组正整数求最大公约数和最小公倍数，每组一行。",
    "scenario": "给出 5 组数：(12, 18)、(24, 36)、(15, 25)、(7, 13)、(48, 18)。请对每组求出最大公约数和最小公倍数，并按“a和b：最大公约数g，最小公倍数l”的格式逐行输出。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第1行：12和18：最大公约数6，最小公倍数36",
      "第2行：24和36：最大公约数12，最小公倍数72",
      "第3行：15和25：最大公约数5，最小公倍数75",
      "第4行：7和13：最大公约数1，最小公倍数91",
      "第5行：48和18：最大公约数6，最小公倍数144"
    ],
    "guide": [
      "用辗转相除法求最大公约数：x, y = y, x % y。",
      "两数最小公倍数 = a × b ÷ 最大公约数。",
      "遍历 pairs 列表，每组输出一行。"
    ],
    "hints": [
      "循环结束时 x 就是最大公约数。",
      "先算最大公约数，再算最小公倍数。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：12和18：最大公约数6，最小公倍数36",
        "第2行：24和36：最大公约数12，最小公倍数72",
        "第3行：15和25：最大公约数5，最小公倍数75",
        "第4行：7和13：最大公约数1，最小公倍数91",
        "第5行：48和18：最大公约数6，最小公倍数144"
      ],
      "expected": [
        "12和18：最大公约数6，最小公倍数36",
        "24和36：最大公约数12，最小公倍数72",
        "15和25：最大公约数5，最小公倍数75",
        "7和13：最大公约数1，最小公倍数91",
        "48和18：最大公约数6，最小公倍数144"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "12和18：最大公约数6，最小公倍数36\n24和36：最大公约数12，最小公倍数72\n15和25：最大公约数5，最小公倍数75\n7和13：最大公约数1，最小公倍数91\n48和18：最大公约数6，最小公倍数144",
    "fileLabel": "python-12-最大公约数与最小公倍数.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-12-最大公约数与最小公倍数.py",
        "filename": "python-12-最大公约数与最小公倍数.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-12-最大公约数与最小公倍数-参考答案.py",
        "filename": "python-12-最大公约数与最小公倍数-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\npairs = [(12, 18), (24, 36), (15, 25), (7, 13), (48, 18)]\nfor a, b in pairs:\n    x, y = a, b\n    ①\n        ②\n    g = x\n    l = ③\n    print(f\"{a}和{b}：最大公约数{g}，最小公倍数{l}\")\n",
    "answerCode": "pairs = [(12, 18), (24, 36), (15, 25), (7, 13), (48, 18)]\nfor a, b in pairs:\n    x, y = a, b\n    while y:\n        x, y = y, x % y\n    g = x\n    l = a * b // g\n    print(f\"{a}和{b}：最大公约数{g}，最小公倍数{l}\")\n"
  },
  {
    "id": "py-leap-year",
    "no": "13",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "闰年判断",
    "tagline": "分支 + 取余 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "按“能被4整除且不能被100整除，或能被400整除”的规则判断 5 个年份。",
    "scenario": "用闰年规则判断 1900、2000、2004、2026、2028 这 5 个年份，每个年份一行，输出“年份：闰年”或“年份：平年”。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第1行：1900：平年",
      "第2行：2000：闰年",
      "第3行：2004：闰年",
      "第4行：2026：平年",
      "第5行：2028：闰年"
    ],
    "guide": [
      "遍历 years 列表。",
      "闰年条件：(y % 4 == 0 and y % 100 != 0) or y % 400 == 0。",
      "根据条件输出“闰年”或“平年”。"
    ],
    "hints": [
      "1900 能被 100 整除但不能被 400 整除，所以不是闰年。",
      "不要漏掉 y % 400 == 0 这一支。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：1900：平年",
        "第2行：2000：闰年",
        "第3行：2004：闰年",
        "第4行：2026：平年",
        "第5行：2028：闰年"
      ],
      "expected": [
        "1900：平年",
        "2000：闰年",
        "2004：闰年",
        "2026：平年",
        "2028：闰年"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "1900：平年\n2000：闰年\n2004：闰年\n2026：平年\n2028：闰年",
    "fileLabel": "python-13-闰年判断.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-13-闰年判断.py",
        "filename": "python-13-闰年判断.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-13-闰年判断-参考答案.py",
        "filename": "python-13-闰年判断-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nyears = [1900, 2000, 2004, 2026, 2028]\nfor y in years:\n    if ①:\n        print(f\"{y}：闰年\")\n    else:\n        print(f\"{y}：平年\")\n",
    "answerCode": "years = [1900, 2000, 2004, 2026, 2028]\nfor y in years:\n    if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:\n        print(f\"{y}：闰年\")\n    else:\n        print(f\"{y}：平年\")\n"
  },
  {
    "id": "py-dedupe",
    "no": "14",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "列表去重排序",
    "tagline": "保留首次出现 + 升序 · 程序填空",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "对列表去重（保留首次出现顺序）、升序排序，并输出元素个数、最大值和最小值。",
    "scenario": "给定列表 data = [12, 5, 12, 7, 5, 9, 1]。请输出去重后的列表（保留首次出现顺序）、升序后的列表、元素个数、最大值和最小值。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第1行：去重后：12 5 7 9 1",
      "第2行：升序：1 5 7 9 12",
      "第3行：元素个数：5",
      "第4行：最大值：12",
      "第5行：最小值：1"
    ],
    "guide": [
      "用循环和 not in 构造 unique 列表，保留首次出现的元素。",
      "用 sorted(unique) 生成升序列表。",
      "分别用 len、max、min 输出统计值。"
    ],
    "hints": [
      "不能直接把 set 转回列表，否则首次出现的顺序可能丢失。",
      "输出列表时用 join 拼成一行，数字之间用空格。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：去重后：12 5 7 9 1",
        "第2行：升序：1 5 7 9 12",
        "第3行：元素个数：5",
        "第4行：最大值：12",
        "第5行：最小值：1"
      ],
      "expected": [
        "去重后：12 5 7 9 1",
        "升序：1 5 7 9 12",
        "元素个数：5",
        "最大值：12",
        "最小值：1"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "去重后：12 5 7 9 1\n升序：1 5 7 9 12\n元素个数：5\n最大值：12\n最小值：1",
    "fileLabel": "python-14-列表去重排序.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-14-列表去重排序.py",
        "filename": "python-14-列表去重排序.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-14-列表去重排序-参考答案.py",
        "filename": "python-14-列表去重排序-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ndata = [12, 5, 12, 7, 5, 9, 1]\nunique = []\nfor x in data:\n    if ①:\n        ②\nordered = ③\nprint(\"去重后：\" + \" \".join(map(str, unique)))\nprint(\"升序：\" + \" \".join(map(str, ordered)))\nprint(f\"元素个数：{len(ordered)}\")\nprint(f\"最大值：{④}\")\nprint(f\"最小值：{⑤}\")\n",
    "answerCode": "data = [12, 5, 12, 7, 5, 9, 1]\nunique = []\nfor x in data:\n    if x not in unique:\n        unique.append(x)\nordered = sorted(unique)\nprint(\"去重后：\" + \" \".join(map(str, unique)))\nprint(\"升序：\" + \" \".join(map(str, ordered)))\nprint(f\"元素个数：{len(ordered)}\")\nprint(f\"最大值：{max(ordered)}\")\nprint(f\"最小值：{min(ordered)}\")\n"
  },
  {
    "id": "py-char-count",
    "no": "15",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "统计字符",
    "tagline": "分类统计字母、数字、空格 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "统计字符串中的字母、数字、空格和其他字符，并输出总字符数。",
    "scenario": "对字符串 text = \"Hello, NJ 2026!\" 逐字符分类统计：英文字母、数字、空格和其他字符各有多少个，最后输出总字符数。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第1行：字母个数：7",
      "第2行：数字个数：4",
      "第3行：空格个数：2",
      "第4行：其他字符个数：2",
      "第5行：总字符数：15"
    ],
    "guide": [
      "遍历 text 中的每个字符 ch。",
      "用 if/elif 分别判断字母、数字、空格，剩余的归为其他字符。",
      "按“字母、数字、空格、其他、总字符数”的顺序输出。"
    ],
    "hints": [
      "判断字母要覆盖大小写两种情况。",
      "空格字符写作 \" \"（英文双引号里留一个空格）。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：字母个数：7",
        "第2行：数字个数：4",
        "第3行：空格个数：2",
        "第4行：其他字符个数：2",
        "第5行：总字符数：15"
      ],
      "expected": [
        "字母个数：7",
        "数字个数：4",
        "空格个数：2",
        "其他字符个数：2",
        "总字符数：15"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "字母个数：7\n数字个数：4\n空格个数：2\n其他字符个数：2\n总字符数：15",
    "fileLabel": "python-15-统计字符.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-15-统计字符.py",
        "filename": "python-15-统计字符.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-15-统计字符-参考答案.py",
        "filename": "python-15-统计字符-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ntext = \"Hello, NJ 2026!\"\nletters = digits = spaces = others = 0\nfor ch in text:\n    if ①:\n        ④\n    elif ②:\n        digits += 1\n    elif ③:\n        spaces += 1\n    else:\n        others += 1\nprint(f\"字母个数：{letters}\")\nprint(f\"数字个数：{digits}\")\nprint(f\"空格个数：{spaces}\")\nprint(f\"其他字符个数：{others}\")\nprint(f\"总字符数：{⑤}\")\n",
    "answerCode": "text = \"Hello, NJ 2026!\"\nletters = digits = spaces = others = 0\nfor ch in text:\n    if (\"a\" <= ch <= \"z\") or (\"A\" <= ch <= \"Z\"):\n        letters += 1\n    elif \"0\" <= ch <= \"9\":\n        digits += 1\n    elif ch == \" \":\n        spaces += 1\n    else:\n        others += 1\nprint(f\"字母个数：{letters}\")\nprint(f\"数字个数：{digits}\")\nprint(f\"空格个数：{spaces}\")\nprint(f\"其他字符个数：{others}\")\nprint(f\"总字符数：{len(text)}\")\n"
  },
  {
    "id": "py-meter",
    "no": "16",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "米尺转换",
    "tagline": "米数 × 3 = 市尺 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "把 5 个以米为单位的长度换算成市尺（1 米 = 3 市尺）。",
    "scenario": "1 米 = 3 市尺。请把列表 [1.2, 2.5, 0.8, 3.0, 1.6] 中的米数依次换算成市尺，每个结果保留 1 位小数，输出格式：<米数>米=<市尺数>市尺。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第1行：1.2米=3.6市尺",
      "第2行：2.5米=7.5市尺",
      "第3行：0.8米=2.4市尺",
      "第4行：3.0米=9.0市尺",
      "第5行：1.6米=4.8市尺"
    ],
    "guide": [
      "遍历 meters 列表。",
      "市尺数 = 米数 × 3。",
      "用 f-string 的 :.1f 保留 1 位小数。"
    ],
    "hints": [
      "“米尺转换”是 1 米 = 3 市尺，不是 3.33。",
      "最小数 0.8 转换后是 2.4，不是 2.4000000000000004。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：1.2米=3.6市尺",
        "第2行：2.5米=7.5市尺",
        "第3行：0.8米=2.4市尺",
        "第4行：3.0米=9.0市尺",
        "第5行：1.6米=4.8市尺"
      ],
      "expected": [
        "1.2米=3.6市尺",
        "2.5米=7.5市尺",
        "0.8米=2.4市尺",
        "3.0米=9.0市尺",
        "1.6米=4.8市尺"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "1.2米=3.6市尺\n2.5米=7.5市尺\n0.8米=2.4市尺\n3.0米=9.0市尺\n1.6米=4.8市尺",
    "fileLabel": "python-16-米尺转换.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-16-米尺转换.py",
        "filename": "python-16-米尺转换.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-16-米尺转换-参考答案.py",
        "filename": "python-16-米尺转换-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nmeters = [1.2, 2.5, 0.8, 3.0, 1.6]\nfor m in meters:\n    chi = ①\n    print(f\"{m}米={chi②}市尺\")\n",
    "answerCode": "meters = [1.2, 2.5, 0.8, 3.0, 1.6]\nfor m in meters:\n    chi = m * 3\n    print(f\"{m}米={chi:.1f}市尺\")\n"
  },
  {
    "id": "py-size",
    "no": "17",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "中国尺码",
    "tagline": "按身高分 S/M/L/XL · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "根据身高给出校服尺码：<160 为 S，160～169 为 M，170～179 为 L，其余为 XL。",
    "scenario": "校服尺码按身高推荐：身高 <160cm 为 S；160≤身高<170cm 为 M；170≤身高<180cm 为 L；其余为 XL。请对 [152, 158, 165, 172, 181] 输出“身高cm：尺码”。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第1行：152cm：S",
      "第2行：158cm：S",
      "第3行：165cm：M",
      "第4行：172cm：L",
      "第5行：181cm：XL"
    ],
    "guide": [
      "遍历 heights 列表，用 if/elif/else 分段判断。",
      "注意边界：160 应该属于 M，170 属于 L。",
      "输出格式是“数字cm：尺码”。"
    ],
    "hints": [
      "if 条件用 <，不是 <=；160 会进入 160<=h<170 这一档。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：152cm：S",
        "第2行：158cm：S",
        "第3行：165cm：M",
        "第4行：172cm：L",
        "第5行：181cm：XL"
      ],
      "expected": [
        "152cm：S",
        "158cm：S",
        "165cm：M",
        "172cm：L",
        "181cm：XL"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "152cm：S\n158cm：S\n165cm：M\n172cm：L\n181cm：XL",
    "fileLabel": "python-17-中国尺码.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-17-中国尺码.py",
        "filename": "python-17-中国尺码.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-17-中国尺码-参考答案.py",
        "filename": "python-17-中国尺码-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nheights = [152, 158, 165, 172, 181]\nfor h in heights:\n    if ①:\n        ④\n    elif ②:\n        size = \"M\"\n    elif ③:\n        size = \"L\"\n    else:\n        size = ⑤\n    print(f\"{h}cm：{size}\")\n",
    "answerCode": "heights = [152, 158, 165, 172, 181]\nfor h in heights:\n    if h < 160:\n        size = \"S\"\n    elif h < 170:\n        size = \"M\"\n    elif h < 180:\n        size = \"L\"\n    else:\n        size = \"XL\"\n    print(f\"{h}cm：{size}\")\n"
  },
  {
    "id": "py-bike-fee",
    "no": "18",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "共享单车计费",
    "tagline": "前 30 分钟 1.5 元 · 程序填空",
    "level": "进阶",
    "minutes": 12,
    "points": 10,
    "summary": "按“前 30 分钟 1.5 元，超过 30 分钟后每 30 分钟加 1 元（不足 30 分钟按 30 分钟算）”计算 5 个时长的费用。",
    "scenario": "共享单车计费：骑行不超过 30 分钟收费 1.5 元；超过 30 分钟的部分，每满 30 分钟加收 1 元（不足 30 分钟按 30 分钟计）。请对 [20, 30, 50, 61, 90] 分钟逐行输出“<分钟>分钟：<费用>元”，费用保留 1 位小数。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第1行：20分钟：1.5元",
      "第2行：30分钟：1.5元",
      "第3行：50分钟：2.5元",
      "第4行：61分钟：3.5元",
      "第5行：90分钟：3.5元"
    ],
    "guide": [
      "先判断是否超过 30 分钟。",
      "超过部分按“不足 30 分钟算 30 分钟”向上取整，可写成 (m - 30 + 29) // 30。",
      "最后用 :.1f 保留 1 位小数输出。"
    ],
    "hints": [
      "50 分钟：超过 20 分钟，按 1 个 30 分钟计。",
      "61 分钟：超过 31 分钟，按 2 个 30 分钟计。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：20分钟：1.5元",
        "第2行：30分钟：1.5元",
        "第3行：50分钟：2.5元",
        "第4行：61分钟：3.5元",
        "第5行：90分钟：3.5元"
      ],
      "expected": [
        "20分钟：1.5元",
        "30分钟：1.5元",
        "50分钟：2.5元",
        "61分钟：3.5元",
        "90分钟：3.5元"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "20分钟：1.5元\n30分钟：1.5元\n50分钟：2.5元\n61分钟：3.5元\n90分钟：3.5元",
    "fileLabel": "python-18-共享单车计费.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-18-共享单车计费.py",
        "filename": "python-18-共享单车计费.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-18-共享单车计费-参考答案.py",
        "filename": "python-18-共享单车计费-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nminutes = [20, 30, 50, 61, 90]\nfor m in minutes:\n    if ①:\n        ②    else:\n        extra = ③\n        ④\n    print(f\"{m}分钟：{fee:.1f}元\")\n",
    "answerCode": "minutes = [20, 30, 50, 61, 90]\nfor m in minutes:\n    if m <= 30:\n        fee = 1.5\n    else:\n        extra = (m - 30 + 29) // 30\n        fee = 1.5 + extra\n    print(f\"{m}分钟：{fee:.1f}元\")\n"
  },
  {
    "id": "py-reverse-num",
    "no": "19",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "反序输出",
    "tagline": "把正整数的各位倒过来 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "把列表中的每个正整数反序输出（去掉前导 0）。",
    "scenario": "对正整数列表 [123, 100, 5678, 20, 7] 依次输出反序后的数。例如 123 反序变成 321，100 反序后是 1。请按“123→321”的格式输出。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第1行：123→321",
      "第2行：100→1",
      "第3行：5678→8765",
      "第4行：20→2",
      "第5行：7→7"
    ],
    "guide": [
      "将整数转成字符串，用切片 [::-1] 反转。",
      "用 int() 转回整数，可以去掉前导 0。",
      "对列表中的每个数按格式输出。"
    ],
    "hints": [
      "str(100)[::-1] 得到 \"001\"，int(\"001\") 才是 1。",
      "不要把数字运算写成倒序，字符切片最简单。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：123→321",
        "第2行：100→1",
        "第3行：5678→8765",
        "第4行：20→2",
        "第5行：7→7"
      ],
      "expected": [
        "123→321",
        "100→1",
        "5678→8765",
        "20→2",
        "7→7"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "123→321\n100→1\n5678→8765\n20→2\n7→7",
    "fileLabel": "python-19-反序输出.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-19-反序输出.py",
        "filename": "python-19-反序输出.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-19-反序输出-参考答案.py",
        "filename": "python-19-反序输出-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\nnums = [123, 100, 5678, 20, 7]\nfor n in nums:\n    rev = ①\n    ②\n",
    "answerCode": "nums = [123, 100, 5678, 20, 7]\nfor n in nums:\n    rev = int(str(n)[::-1])\n    print(f\"{n}→{rev}\")\n"
  },
  {
    "id": "py-bacteria",
    "no": "20",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "细菌增长",
    "tagline": "每小时翻倍 · 程序填空",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "初始有 100 个细菌，每小时翻一倍，输出 0～4 小时后的数量。",
    "scenario": "某培养皿中有 100 个细菌，每小时数量翻一倍。请输出 0、1、2、3、4 小时后细菌的数量，每行格式为“<小时>小时后：<数量>”。\n\n本题是程序填空题：程序主体已经给出，请把代码中的序号（①②③……）替换成正确的 Python 代码，不要改动原有结构，填完后删除序号并运行。",
    "checkpoints": [
      "第1行：0小时后：100",
      "第2行：1小时后：200",
      "第3行：2小时后：400",
      "第4行：3小时后：800",
      "第5行：4小时后：1600"
    ],
    "guide": [
      "用 count 保存当前数量，初始为 100。",
      "用 range(5) 依次得到 0～4 小时；每输出一行后数量乘 2。",
      "注意是先输出，再翻倍。"
    ],
    "hints": [
      "每小时翻一倍就是乘以 2。",
      "0 小时后是 100，1 小时后是 200。"
    ],
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：0小时后：100",
        "第2行：1小时后：200",
        "第3行：2小时后：400",
        "第4行：3小时后：800",
        "第5行：4小时后：1600"
      ],
      "expected": [
        "0小时后：100",
        "1小时后：200",
        "2小时后：400",
        "3小时后：800",
        "4小时后：1600"
      ]
    },
    "pyodideOnly": true,
    "expectedOutput": "0小时后：100\n1小时后：200\n2小时后：400\n3小时后：800\n4小时后：1600",
    "fileLabel": "python-20-细菌增长.py",
    "files": [
      {
        "label": "下载 .py 素材（程序填空）",
        "href": "assets/labs/python/python-20-细菌增长.py",
        "filename": "python-20-细菌增长.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-20-细菌增长-参考答案.py",
        "filename": "python-20-细菌增长-参考答案.py"
      }
    ],
    "starterCode": "# 程序填空：把代码中的序号（①②③……）换成正确的 Python 代码，并删除序号。\ncount = 100\nfor h in ①:\n    print(f\"{h}小时后：{count}\")\n    ②\n",
    "answerCode": "count = 100\nfor h in range(5):\n    print(f\"{h}小时后：{count}\")\n    count *= 2\n"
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
