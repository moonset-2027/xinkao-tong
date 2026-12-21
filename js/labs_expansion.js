/* 信考通 · 上机操作题（扩展卷）
 * 扩展 11 道：Python 8 道、Excel/WPS 2 道、Access 1 道。加上原有 4 道，共 15 道。
 * 新 Python 题用浏览器内 Pyodide 逐行判分；Excel / Access 为真实素材 + 自检。
 */
(function () {
  const XXK = window.XXK;
  XXK.labs.push(...[
  {
    "id": "py-perfect",
    "no": "05",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "完数",
    "tagline": "循环试因子：6、28、496",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "找出 1～1000 以内的所有完数，统计个数并报告最大完数。",
    "scenario": "一个自然数恰好等于它所有真因子（不包括它本身）之和，这个数就叫“完数”。例如 6 = 1 + 2 + 3。请找出 1～1000（含 1 和 1000）之间的全部完数。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-05-完数.py",
        "filename": "python-05-完数.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-05-完数-参考答案.py",
        "filename": "python-05-完数-参考答案.py"
      }
    ],
    "fileLabel": "python-05-完数.py",
    "starterCode": "# 找出 1～1000 以内的完数，从小到大每行输出一个。\n# 最后两行输出：完数个数：<个数>、最大完数：<最大值>\n\n# TODO：在这里写代码\n",
    "answerCode": "perfect = []\nfor n in range(1, 1001):\n    s = 0\n    for i in range(1, n):\n        if n % i == 0:\n            s += i\n    if s == n:\n        perfect.append(n)\n\nfor x in perfect:\n    print(x)\nprint(f\"完数个数：{len(perfect)}\")\nprint(f\"最大完数：{max(perfect)}\")\n",
    "expectedOutput": "6\n28\n496\n完数个数：3\n最大完数：496",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-narcissistic",
    "no": "06",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "水仙花数",
    "tagline": "三位数各位立方和",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "找出全部三位水仙花数，每行一个并按从小到大输出，最后统计个数。",
    "scenario": "一个三位数如果等于它各位数字的立方和，就称为“水仙花数”，例如 153 = 1³ + 5³ + 3³。请找出所有三位水仙花数。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-06-水仙花数.py",
        "filename": "python-06-水仙花数.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-06-水仙花数-参考答案.py",
        "filename": "python-06-水仙花数-参考答案.py"
      }
    ],
    "fileLabel": "python-06-水仙花数.py",
    "starterCode": "# 找出全部三位水仙花数。\n# 从小到大每行输出一个，最后一行输出：水仙花数个数：<个数>\n\n# TODO：在这里写代码\n",
    "answerCode": "flowers = []\nfor n in range(100, 1000):\n    a = n // 100\n    b = n // 10 % 10\n    c = n % 10\n    if a ** 3 + b ** 3 + c ** 3 == n:\n        flowers.append(n)\n\nfor x in flowers:\n    print(x)\nprint(f\"水仙花数个数：{len(flowers)}\")\n",
    "expectedOutput": "153\n370\n371\n407\n水仙花数个数：4",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-fib",
    "no": "07",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "斐波那契数列",
    "tagline": "前两项为 1、1",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "生成斐波那契数列前 10 项，求第 10 项、前 10 项和、偶数个数和最大项，并输出整列。",
    "scenario": "斐波那契数列的前两项都是 1，从第 3 项起，每一项等于前两项之和。请生成前 10 项，完成指定输出。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-07-斐波那契数列.py",
        "filename": "python-07-斐波那契数列.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-07-斐波那契数列-参考答案.py",
        "filename": "python-07-斐波那契数列-参考答案.py"
      }
    ],
    "fileLabel": "python-07-斐波那契数列.py",
    "starterCode": "fib = [1, 1]\n# 补到 10 项；然后输出：第10项、前10项和、偶数个数、最大项、完整序列\n# 示例输出格式：第10项：55\n\n# TODO：在这里写代码\n",
    "answerCode": "fib = [1, 1]\nfor i in range(2, 10):\n    fib.append(fib[i - 1] + fib[i - 2])\n\nprint(f\"第10项：{fib[-1]}\")\nprint(f\"前10项和：{sum(fib)}\")\nprint(f\"偶数个数：{sum(1 for x in fib if x % 2 == 0)}\")\nprint(f\"最大项：{max(fib)}\")\nprint(\"前10项：\" + \" \".join(map(str, fib)))\n",
    "expectedOutput": "第10项：55\n前10项和：143\n偶数个数：3\n最大项：55\n前10项：1 1 2 3 5 8 13 21 34 55",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-temp",
    "no": "08",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "摄氏温度转换",
    "tagline": "F = C × 9 ÷ 5 + 32",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "把 5 个摄氏度转换成华氏度：每个转换结果保留 1 位小数。",
    "scenario": "物理小组记录了 0、10、20、30、40 五个摄氏度值。请用公式 F = C × 9 ÷ 5 + 32 换算成华氏度，并逐行输出。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-08-摄氏温度转换.py",
        "filename": "python-08-摄氏温度转换.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-08-摄氏温度转换-参考答案.py",
        "filename": "python-08-摄氏温度转换-参考答案.py"
      }
    ],
    "fileLabel": "python-08-摄氏温度转换.py",
    "starterCode": "celsius = [0, 10, 20, 30, 40]\n# 逐行输出：<摄氏度>摄氏度=<华氏度>华氏度（保留 1 位小数）\n\n# TODO：在这里写代码\n",
    "answerCode": "celsius = [0, 10, 20, 30, 40]\nfor c in celsius:\n    f = c * 9 / 5 + 32\n    print(f\"{c}摄氏度={f:.1f}华氏度\")\n",
    "expectedOutput": "0摄氏度=32.0华氏度\n10摄氏度=50.0华氏度\n20摄氏度=68.0华氏度\n30摄氏度=86.0华氏度\n40摄氏度=104.0华氏度",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-taxi",
    "no": "09",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "出租车计费",
    "tagline": "起步价 + 超出部分",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "按“起步价 10 元（含 3 公里），超过 3 公里每公里 2.5 元”计算 5 个里程的费用。",
    "scenario": "某市出租车计费规则：行程不超过 3 公里收起步价 10 元；超过 3 公里的部分按每公里 2.5 元计费。请对里程 [2,3,5,8,12] 公里逐行输出费用。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-09-出租车计费.py",
        "filename": "python-09-出租车计费.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-09-出租车计费-参考答案.py",
        "filename": "python-09-出租车计费-参考答案.py"
      }
    ],
    "fileLabel": "python-09-出租车计费.py",
    "starterCode": "distances = [2, 3, 5, 8, 12]\n# 按计费规则逐行输出：<公里>公里：<费用>元（保留 1 位小数）\n\n# TODO：在这里写代码\n",
    "answerCode": "distances = [2, 3, 5, 8, 12]\nfor km in distances:\n    if km <= 3:\n        fee = 10\n    else:\n        fee = 10 + (km - 3) * 2.5\n    print(f\"{km}公里：{fee:.1f}元\")\n",
    "expectedOutput": "2公里：10.0元\n3公里：10.0元\n5公里：15.0元\n8公里：22.5元\n12公里：32.5元",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-caesar",
    "no": "10",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "凯撒密码",
    "tagline": "大写字母向后移 3 位",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "把 5 个大写单词每个字母向后移 3 位，Z 之后回到 A。",
    "scenario": "凯撒密码把字母表的每个字母向后移动固定位数。请实现向后移动 3 位的加密，对 HELLO、PYTHON、ABC、XYZ、NANJING 逐行输出密文。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-10-凯撒密码.py",
        "filename": "python-10-凯撒密码.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-10-凯撒密码-参考答案.py",
        "filename": "python-10-凯撒密码-参考答案.py"
      }
    ],
    "fileLabel": "python-10-凯撒密码.py",
    "starterCode": "words = ['HELLO', 'PYTHON', 'ABC', 'XYZ', 'NANJING']\n# 每个字母向后移动 3 位（Z 之后回到 A），逐行输出加密结果\n\n# TODO：在这里写代码\n",
    "answerCode": "def encrypt(word):\n    result = \"\"\n    for ch in word:\n        result += chr((ord(ch) - ord(\"A\") + 3) % 26 + ord(\"A\"))\n    return result\n\nwords = [\"HELLO\", \"PYTHON\", \"ABC\", \"XYZ\", \"NANJING\"]\nfor word in words:\n    print(encrypt(word))\n",
    "expectedOutput": "KHOOR\nSBWKRQ\nDEF\nABC\nQDQMLQJ",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-arithseq",
    "no": "11",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "等差数列",
    "tagline": "首项 3，公差 4",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "首项为 3、公差为 4 的等差数列，求第 10 项、第 20 项和前 20 项和等。",
    "scenario": "一个等差数列的首项是 3，公差是 4，共有 20 项。请分别求出第 10 项、第 20 项和前 20 项的和，并输出首项与公差。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-11-等差数列.py",
        "filename": "python-11-等差数列.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-11-等差数列-参考答案.py",
        "filename": "python-11-等差数列-参考答案.py"
      }
    ],
    "fileLabel": "python-11-等差数列.py",
    "starterCode": "a1 = 3\nd = 4\nn = 20\n# 输出：第10项、第20项、前20项和、首项、公差（共五行）\n\n# TODO：在这里写代码\n",
    "answerCode": "a1 = 3\nd = 4\nn = 20\nprint(f\"第10项：{a1 + 9 * d}\")\nprint(f\"第20项：{a1 + 19 * d}\")\nprint(f\"前20项和：{n * (a1 + (a1 + (n - 1) * d)) // 2}\")\nprint(f\"首项：{a1}\")\nprint(f\"公差：{d}\")\n",
    "expectedOutput": "第10项：39\n第20项：79\n前20项和：820\n首项：3\n公差：4",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-reverse",
    "no": "12",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "数字反转",
    "tagline": "倒着读，再判断回文",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "对 4 个正整数求数字反转，判断它是否为回文数，并统计回文数个数。",
    "scenario": "把一个正整数的各位数字倒过来读，得到它的逆序数（去掉前导 0）。如果原数和逆序数相等，它就是回文数。请处理 12321、12345、1002、505。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-12-数字反转.py",
        "filename": "python-12-数字反转.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-12-数字反转-参考答案.py",
        "filename": "python-12-数字反转-参考答案.py"
      }
    ],
    "fileLabel": "python-12-数字反转.py",
    "starterCode": "nums = [12321, 12345, 1002, 505]\n# 逐行输出：<原数>→<逆序数>，是/不是回文数\n# 最后输出：回文数个数：<个数>\n\n# TODO：在这里写代码\n",
    "answerCode": "nums = [12321, 12345, 1002, 505]\ncount = 0\nfor n in nums:\n    rev = int(str(n)[::-1])\n    ok = n == rev\n    if ok:\n        count += 1\n    print(f\"{n}→{rev}，{'是' if ok else '不是'}回文数\")\nprint(f\"回文数个数：{count}\")\n",
    "expectedOutput": "12321→12321，是回文数\n12345→54321，不是回文数\n1002→2001，不是回文数\n505→505，是回文数\n回文数个数：2",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "excel-book-sales",
    "no": "13",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "图书销售汇总",
    "tagline": "金额公式、排序与 SUMIF",
    "level": "基础",
    "minutes": 15,
    "points": 10,
    "summary": "为 12 笔图书销售计算金额、按金额降序排序，并用 SUM / SUMIF / COUNTIF 完成三项汇总。",
    "scenario": "校图书角整理了 12 本图书的销售记录。请在 WPS 表格 / Excel 中完成金额计算、排序和销售额汇总。",
    "checkpoints": [
      "在“销售记录”F2:F13 用公式 =D2*E2 计算每笔金额。",
      "将“销售记录”按“金额”列从高到低排序（整行记录一起移动）。",
      "在“汇总结果”B2 用 SUM 计算全部订单的总销售额。",
      "在“汇总结果”B3 用 SUMIF 计算“科技”类图书的销售额。",
      "在“汇总结果”B4 用 COUNTIF 统计金额不少于 100 元的订单数。"
    ],
    "guide": [
      "下载素材，先另存为自己的文件。",
      "在“销售记录”F2 输入 =D2*E2，向下填充到 F13。",
      "选中“销售记录”的 A1:F13，按“金额”列降序排序。",
      "在“汇总结果”B2、B3、B4 分别输入 SUM、SUMIF、COUNTIF 公式，检查后保存。"
    ],
    "hints": [
      "SUMIF 的第 2 个参数是条件“科技”，第 3 个参数是要求和的实际区域。",
      "COUNTIF 的条件 >=100 要放在英文双引号中。",
      "排序时只选“金额”一列会打乱整行，务必选中所有数据列。"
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
          "where": "销售记录!F2",
          "formula": "=D2*E2"
        },
        {
          "where": "汇总结果!B2（总销售额）",
          "formula": "=SUM(销售记录!F2:F13)"
        },
        {
          "where": "汇总结果!B3（科技类销售额）",
          "formula": "=SUMIF(销售记录!C2:C13,\"科技\",销售记录!F2:F13)"
        },
        {
          "where": "汇总结果!B4（金额≥100 的订单数）",
          "formula": "=COUNTIF(销售记录!F2:F13,\">=100\")"
        }
      ],
      "expected": [
        [
          "总销售额",
          "3897 元"
        ],
        [
          "科技类销售额",
          "1610 元"
        ],
        [
          "金额≥100 的订单数",
          "12 笔"
        ],
        [
          "金额最高的一笔",
          "Python编程入门，540 元"
        ]
      ],
      "extra": "金额降序后，最高的三笔为 540、480、424 元。"
    }
  },
  {
    "id": "excel-score-analysis",
    "no": "14",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "信息技术模拟成绩分析",
    "tagline": "总分、嵌套 IF、名次与统计",
    "level": "进阶",
    "minutes": 16,
    "points": 10,
    "summary": "对 12 名同学的信息技术模拟成绩计算总分、等级、名次、平均分和优秀人数。",
    "scenario": "一次信息技术模拟考试后，12 名同学的选择题与操作题得分已整理成表。请你在 WPS 表格 / Excel 中完成总分、等级、名次和统计指标。",
    "checkpoints": [
      "在“成绩表”E2:E13 用 SUM 公式计算每位同学的总分。",
      "在“成绩表”F2:F13 用嵌套 IF 判断等级：≥90 优秀、≥75 良好、≥60 合格、其余待提高。",
      "在“成绩表”G2:G13 用 RANK.EQ 计算名次（按总分从高到低，区域要绝对引用）。",
      "在“统计结果”B2 用 AVERAGE 计算平均总分。",
      "在“统计结果”B3 用 COUNTIF 统计“优秀”的人数。"
    ],
    "guide": [
      "下载素材，另存为自己的工作簿。",
      "在 E2 输入 =SUM(C2:D2)，向下填充至 E13。",
      "在 F2 输入嵌套 IF 公式并向下填充；在 G2 输入 RANK.EQ 公式，区域使用 $E$2:$E$13 绝对引用。",
      "在“统计结果”B2 使用 AVERAGE，B3 使用 COUNTIF，检查后保存。"
    ],
    "hints": [
      "嵌套 IF 要从条件最严格的等级开始判断。",
      "RANK.EQ 不写排序方式时默认降序；下拉填充时区域要绝对引用。",
      "AVERAGE 和 COUNTIF 都要引用“成绩表”的对应区域。"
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
          "where": "成绩表!E2（总分）",
          "formula": "=SUM(C2:D2)"
        },
        {
          "where": "成绩表!F2（等级）",
          "formula": "=IF(E2>=90,\"优秀\",IF(E2>=75,\"良好\",IF(E2>=60,\"合格\",\"待提高\")))"
        },
        {
          "where": "成绩表!G2（名次）",
          "formula": "=RANK.EQ(E2,$E$2:$E$13)"
        },
        {
          "where": "统计结果!B2（平均总分）",
          "formula": "=AVERAGE(成绩表!E2:E13)"
        },
        {
          "where": "统计结果!B3（优秀人数）",
          "formula": "=COUNTIF(成绩表!F2:F13,\"优秀\")"
        }
      ],
      "expected": [
        [
          "平均总分",
          "73.25"
        ],
        [
          "优秀人数",
          "2"
        ],
        [
          "最高总分",
          "95"
        ],
        [
          "最低总分",
          "47"
        ]
      ],
      "extra": "等级统计：优秀 2 人、良好 5 人、合格 2 人、待提高 3 人。名次用 RANK.EQ 按总分降序计算。"
    }
  },
  {
    "id": "access-library",
    "no": "15",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "图书借阅管理",
    "tagline": "导入三表、建关系、做三个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建借阅管理数据库，建立关系，并完成已归还明细、分类借阅次数和未归还图书三个查询。",
    "scenario": "校图书馆有三张表：读者、图书、借阅。请从空白 Access 数据库开始导入数据，并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“读者”“图书”“借阅”三张表，勾选“第一行包含列标题”，并把 读者号 / 书号 / 借阅号 设为主键。",
      "建立“读者 → 借阅”“图书 → 借阅”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已归还借阅明细”查询：显示姓名、书名、借阅日期、归还日期；只保留“已归还”，按借阅日期升序。",
      "创建“各类图书借阅次数”查询：按图书分类分组，统计记录数并命名为“借阅次数”，按次数降序。",
      "创建“未归还图书”查询：显示姓名、书名、借阅日期；只保留“未归还”，按借阅日期降序。"
    ],
    "guide": [
      "新建“图书借阅管理.accdb”。",
      "依次导入“读者”“图书”“借阅”三个工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 读者→借阅、图书→借阅 的一对多关系，勾选“实施参照完整性”。",
      "用查询设计或 SQL 视图完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "读者和图书是一端，借阅记录是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认自动出现的表间连线。",
      "分组统计时 SELECT 中只放分类字段和 COUNT(*)。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-02-图书借阅管理-素材.xlsx",
        "filename": "access-02-图书借阅管理-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-02-查询参考答案.sql",
        "filename": "access-02-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已归还借阅明细",
          "sql": "SELECT 读者.姓名, 图书.书名, 借阅.借阅日期, 借阅.归还日期\nFROM (读者 INNER JOIN 借阅 ON 读者.读者号 = 借阅.读者号)\n     INNER JOIN 图书 ON 借阅.书号 = 图书.书号\nWHERE 借阅.状态 = '已归还'\nORDER BY 借阅.借阅日期 ASC;"
        },
        {
          "name": "各类图书借阅次数",
          "sql": "SELECT 图书.分类, COUNT(*) AS 借阅次数\nFROM 图书 INNER JOIN 借阅 ON 图书.书号 = 借阅.书号\nGROUP BY 图书.分类\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "未归还图书",
          "sql": "SELECT 读者.姓名, 图书.书名, 借阅.借阅日期\nFROM (读者 INNER JOIN 借阅 ON 读者.读者号 = 借阅.读者号)\n     INNER JOIN 图书 ON 借阅.书号 = 图书.书号\nWHERE 借阅.状态 = '未归还'\nORDER BY 借阅.借阅日期 DESC;"
        }
      ],
      "expected": [
        [
          "已归还借阅明细",
          "9 条，按借阅日期升序"
        ],
        [
          "各类图书借阅次数",
          "科技 6、科普 4、文学 3、历史 2"
        ],
        [
          "未归还图书",
          "6 条，按借阅日期降序"
        ]
      ],
      "extra": "读者 10 条、图书 8 条、借阅 15 条。"
    }
  }
]);
})();
