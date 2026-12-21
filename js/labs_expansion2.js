/* 信考通 · 上机操作题（20 道题库扩展）
 * 新增 45 道：Python 10、Excel 17、Access 18。
 * 加上原有 4 + 补全的 11，共 60 道（每类 20 道）。
 */
(function () {
  const XXK = window.XXK;
  XXK.labs.push(...[
  {
    "id": "py-grade-count",
    "no": "16",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "成绩等级统计",
    "tagline": "if/elif 分级 + 统计",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "对 10 个成绩按优秀、良好、合格、待提高四级统计人数，并输出平均分。",
    "scenario": "某次信息技术模拟测试的 10 个成绩为：95、82、76、58、91、64、88、73、49、100。请按 ≥90 优秀、≥75 良好、≥60 合格、其余待提高 统计人数，并输出平均分（保留 1 位小数）。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-13-成绩等级统计.py",
        "filename": "python-13-成绩等级统计.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-13-成绩等级统计-参考答案.py",
        "filename": "python-13-成绩等级统计-参考答案.py"
      }
    ],
    "fileLabel": "python-13-成绩等级统计.py",
    "starterCode": "scores = [95, 82, 76, 58, 91, 64, 88, 73, 49, 100]\n# 统计四个等级的人数并输出，再输出平均分（保留 1 位小数）\n# TODO：在这里写代码\n",
    "answerCode": "scores = [95, 82, 76, 58, 91, 64, 88, 73, 49, 100]\nlevels = {\"优秀\": 0, \"良好\": 0, \"合格\": 0, \"待提高\": 0}\nfor s in scores:\n    if s >= 90:\n        levels[\"优秀\"] += 1\n    elif s >= 75:\n        levels[\"良好\"] += 1\n    elif s >= 60:\n        levels[\"合格\"] += 1\n    else:\n        levels[\"待提高\"] += 1\nfor k in [\"优秀\", \"良好\", \"合格\", \"待提高\"]:\n    print(f\"{k}：{levels[k]}\")\nprint(f\"平均分：{sum(scores) / len(scores):.1f}\")\n",
    "expectedOutput": "优秀：3\n良好：3\n合格：2\n待提高：2\n平均分：77.6",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-gcd-lcm",
    "no": "17",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "最大公约数与最小公倍数",
    "tagline": "辗转相除法",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "对 5 组正整数求最大公约数和最小公倍数，每组一行。",
    "scenario": "给出 5 组数：(12, 18)、(24, 36)、(15, 25)、(7, 13)、(48, 18)。请对每组求出最大公约数和最小公倍数，并按“a和b：最大公约数g，最小公倍数l”的格式逐行输出。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-14-最大公约数与最小公倍数.py",
        "filename": "python-14-最大公约数与最小公倍数.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-14-最大公约数与最小公倍数-参考答案.py",
        "filename": "python-14-最大公约数与最小公倍数-参考答案.py"
      }
    ],
    "fileLabel": "python-14-最大公约数与最小公倍数.py",
    "starterCode": "pairs = [(12, 18), (24, 36), (15, 25), (7, 13), (48, 18)]\n# 每组一行：a和b：最大公约数g，最小公倍数l\n# TODO：在这里写代码\n",
    "answerCode": "pairs = [(12, 18), (24, 36), (15, 25), (7, 13), (48, 18)]\nfor a, b in pairs:\n    x, y = a, b\n    while y:\n        x, y = y, x % y\n    g = x\n    l = a * b // g\n    print(f\"{a}和{b}：最大公约数{g}，最小公倍数{l}\")\n",
    "expectedOutput": "12和18：最大公约数6，最小公倍数36\n24和36：最大公约数12，最小公倍数72\n15和25：最大公约数5，最小公倍数75\n7和13：最大公约数1，最小公倍数91\n48和18：最大公约数6，最小公倍数144",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-leap-year",
    "no": "18",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "闰年判断",
    "tagline": "分支 + 取余",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "按“能被4整除且不能被100整除，或能被400整除”的规则判断 5 个年份。",
    "scenario": "用闰年规则判断 1900、2000、2004、2026、2028 这 5 个年份，每个年份一行，输出“年份：闰年”或“年份：平年”。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-15-闰年判断.py",
        "filename": "python-15-闰年判断.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-15-闰年判断-参考答案.py",
        "filename": "python-15-闰年判断-参考答案.py"
      }
    ],
    "fileLabel": "python-15-闰年判断.py",
    "starterCode": "years = [1900, 2000, 2004, 2026, 2028]\n# 每行输出：年份：闰年 / 年份：平年\n# TODO：在这里写代码\n",
    "answerCode": "years = [1900, 2000, 2004, 2026, 2028]\nfor y in years:\n    if (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:\n        print(f\"{y}：闰年\")\n    else:\n        print(f\"{y}：平年\")\n",
    "expectedOutput": "1900：平年\n2000：闰年\n2004：闰年\n2026：平年\n2028：闰年",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-dedupe",
    "no": "19",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "列表去重排序",
    "tagline": "保留首次出现 + 升序",
    "level": "基础",
    "minutes": 12,
    "points": 10,
    "summary": "对列表去重（保留首次出现顺序）、升序排序，并输出元素个数、最大值和最小值。",
    "scenario": "给定列表 data = [12, 5, 12, 7, 5, 9, 1]。请输出去重后的列表（保留首次出现顺序）、升序后的列表、元素个数、最大值和最小值。",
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
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-16-列表去重排序.py",
        "filename": "python-16-列表去重排序.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-16-列表去重排序-参考答案.py",
        "filename": "python-16-列表去重排序-参考答案.py"
      }
    ],
    "fileLabel": "python-16-列表去重排序.py",
    "starterCode": "data = [12, 5, 12, 7, 5, 9, 1]\n# 输出去重后、升序、元素个数、最大值、最小值（共五行）\n# TODO：在这里写代码\n",
    "answerCode": "data = [12, 5, 12, 7, 5, 9, 1]\nunique = []\nfor x in data:\n    if x not in unique:\n        unique.append(x)\nordered = sorted(unique)\nprint(\"去重后：\" + \" \".join(map(str, unique)))\nprint(\"升序：\" + \" \".join(map(str, ordered)))\nprint(f\"元素个数：{len(ordered)}\")\nprint(f\"最大值：{max(ordered)}\")\nprint(f\"最小值：{min(ordered)}\")\n",
    "expectedOutput": "去重后：12 5 7 9 1\n升序：1 5 7 9 12\n元素个数：5\n最大值：12\n最小值：1",
    "pyodideOnly": true,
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
    }
  },
  {
    "id": "py-wordfreq",
    "no": "20",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "词频统计",
    "tagline": "字典计数",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "统计英文句子中每个单词出现的次数，按次数降序、同频按首次出现顺序输出，并输出不同单词数。",
    "scenario": "句子“to be or not to be”中共有 6 个单词。请统计每个单词出现的次数，按次数从高到低输出；次数相同的按首次出现的先后顺序输出；最后输出不同单词数。",
    "checkpoints": [
      "第1行：to：2",
      "第2行：be：2",
      "第3行：or：1",
      "第4行：not：1",
      "第5行：不同单词数：4"
    ],
    "guide": [
      "用 text.split() 得到单词列表（本题无标点）。",
      "用字典 freq 累加每个单词的次数。",
      "按 (-次数, 首次出现位置) 排序，逐行输出；最后输出 len(freq)。"
    ],
    "hints": [
      "可以先建一个 dict 保存次数，排序时用 key=lambda w: (-freq[w], words.index(w))。"
    ],
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-17-词频统计.py",
        "filename": "python-17-词频统计.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-17-词频统计-参考答案.py",
        "filename": "python-17-词频统计-参考答案.py"
      }
    ],
    "fileLabel": "python-17-词频统计.py",
    "starterCode": "text = \"to be or not to be\"\n# 按次数从高到低输出每个单词及次数；最后输出不同单词数\n# TODO：在这里写代码\n",
    "answerCode": "text = \"to be or not to be\"\nwords = text.split()\nfreq = {}\nfor w in words:\n    freq[w] = freq.get(w, 0) + 1\nfor w in sorted(freq, key=lambda x: (-freq[x], words.index(x))):\n    print(f\"{w}：{freq[w]}\")\nprint(f\"不同单词数：{len(freq)}\")\n",
    "expectedOutput": "to：2\nbe：2\nor：1\nnot：1\n不同单词数：4",
    "pyodideOnly": true,
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：to：2",
        "第2行：be：2",
        "第3行：or：1",
        "第4行：not：1",
        "第5行：不同单词数：4"
      ],
      "expected": [
        "to：2",
        "be：2",
        "or：1",
        "not：1",
        "不同单词数：4"
      ]
    }
  },
  {
    "id": "py-matrix-diag",
    "no": "21",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "二维列表对角线",
    "tagline": "主、副对角线与最大值",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "对 3×3 二维列表求主对角线、副对角线及各项和，并求矩阵最大值。",
    "scenario": "给定 3×3 列表 matrix = [[1,2,3],[4,5,6],[7,8,9]]。请输出主对角线元素、主对角线和、副对角线元素、副对角线和、最大值，共五行。",
    "checkpoints": [
      "第1行：主对角线：1 5 9",
      "第2行：主对角线和：15",
      "第3行：副对角线：3 5 7",
      "第4行：副对角线和：15",
      "第5行：最大值：9"
    ],
    "guide": [
      "主对角线元素是 matrix[i][i]。",
      "副对角线元素是 matrix[i][2-i]。",
      "最大值可用 max(max(row) for row in matrix) 求。"
    ],
    "hints": [
      "每个元素输出一行时用 join 拼成字符串。",
      "二维列表的下标从 0 开始。"
    ],
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-18-二维列表对角线.py",
        "filename": "python-18-二维列表对角线.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-18-二维列表对角线-参考答案.py",
        "filename": "python-18-二维列表对角线-参考答案.py"
      }
    ],
    "fileLabel": "python-18-二维列表对角线.py",
    "starterCode": "matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\n# 依次输出：主对角线、主对角线和、副对角线、副对角线和、最大值\n# TODO：在这里写代码\n",
    "answerCode": "matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nmain = [matrix[i][i] for i in range(3)]\nanti = [matrix[i][2 - i] for i in range(3)]\nprint(\"主对角线：\" + \" \".join(map(str, main)))\nprint(f\"主对角线和：{sum(main)}\")\nprint(\"副对角线：\" + \" \".join(map(str, anti)))\nprint(f\"副对角线和：{sum(anti)}\")\nprint(f\"最大值：{max(max(row) for row in matrix)}\")\n",
    "expectedOutput": "主对角线：1 5 9\n主对角线和：15\n副对角线：3 5 7\n副对角线和：15\n最大值：9",
    "pyodideOnly": true,
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：主对角线：1 5 9",
        "第2行：主对角线和：15",
        "第3行：副对角线：3 5 7",
        "第4行：副对角线和：15",
        "第5行：最大值：9"
      ],
      "expected": [
        "主对角线：1 5 9",
        "主对角线和：15",
        "副对角线：3 5 7",
        "副对角线和：15",
        "最大值：9"
      ]
    }
  },
  {
    "id": "py-binary-search",
    "no": "22",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "二分查找",
    "tagline": "有序列表 + 下标",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "在有序列表中用二分查找找 5 个目标，存在则输出下标，不存在则输出“未找到”。",
    "scenario": "有序列表 arr = [2,5,8,12,16,23,38,56,72,91]。请用二分查找依次找 23、72、2、50、91：存在则输出“目标：下标 x”，不存在则输出“目标：未找到”。",
    "checkpoints": [
      "第1行：23：下标 5",
      "第2行：72：下标 8",
      "第3行：2：下标 0",
      "第4行：50：未找到",
      "第5行：91：下标 9"
    ],
    "guide": [
      "设置 low=0、high=len(arr)-1，循环取 mid=(low+high)//2。",
      "若 arr[mid]==target 返回 mid；若 arr[mid]<target，low=mid+1；否则 high=mid-1。",
      "遍历目标列表，按格式输出结果。"
    ],
    "hints": [
      "列表下标从 0 开始。",
      "找不到时返回 -1，据此输出“未找到”。"
    ],
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-19-二分查找.py",
        "filename": "python-19-二分查找.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-19-二分查找-参考答案.py",
        "filename": "python-19-二分查找-参考答案.py"
      }
    ],
    "fileLabel": "python-19-二分查找.py",
    "starterCode": "arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\ntargets = [23, 72, 2, 50, 91]\n# 依次二分查找并输出：目标：下标 x / 目标：未找到\n# TODO：在这里写代码\n",
    "answerCode": "def search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\narr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\ntargets = [23, 72, 2, 50, 91]\nfor t in targets:\n    p = search(arr, t)\n    print(f\"{t}：下标 {p}\" if p != -1 else f\"{t}：未找到\")\n",
    "expectedOutput": "23：下标 5\n72：下标 8\n2：下标 0\n50：未找到\n91：下标 9",
    "pyodideOnly": true,
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：23：下标 5",
        "第2行：72：下标 8",
        "第3行：2：下标 0",
        "第4行：50：未找到",
        "第5行：91：下标 9"
      ],
      "expected": [
        "23：下标 5",
        "72：下标 8",
        "2：下标 0",
        "50：未找到",
        "91：下标 9"
      ]
    }
  },
  {
    "id": "py-hanoi",
    "no": "23",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "汉诺塔移动次数",
    "tagline": "递归的 2ⁿ−1",
    "level": "进阶",
    "minutes": 12,
    "points": 10,
    "summary": "用递归计算 1～5 层汉诺塔所需的移动次数。",
    "scenario": "汉诺塔问题中，1 层需移动 1 次，每增加 1 层移动次数变为 2 倍再加 1。请用递归函数求 1～5 层的移动次数，并逐行输出“n层：x次”。",
    "checkpoints": [
      "第1行：1层：1次",
      "第2行：2层：3次",
      "第3行：3层：7次",
      "第4行：4层：15次",
      "第5行：5层：31次"
    ],
    "guide": [
      "定义递归函数：n==1 返回 1；否则返回 2 * moves(n-1) + 1。",
      "遍历 n=1..5 调用函数并输出。"
    ],
    "hints": [
      "递归函数要先写终止条件 n == 1。"
    ],
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-20-汉诺塔移动次数.py",
        "filename": "python-20-汉诺塔移动次数.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-20-汉诺塔移动次数-参考答案.py",
        "filename": "python-20-汉诺塔移动次数-参考答案.py"
      }
    ],
    "fileLabel": "python-20-汉诺塔移动次数.py",
    "starterCode": "def moves(n):\n    # 补全递归函数\n    pass\n\n# 输出 1 层到 5 层的移动次数，每行：n层：x次\n# TODO：在这里写代码\n",
    "answerCode": "def moves(n):\n    if n == 1:\n        return 1\n    return 2 * moves(n - 1) + 1\n\nfor n in range(1, 6):\n    print(f\"{n}层：{moves(n)}次\")\n",
    "expectedOutput": "1层：1次\n2层：3次\n3层：7次\n4层：15次\n5层：31次",
    "pyodideOnly": true,
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：1层：1次",
        "第2行：2层：3次",
        "第3行：3层：7次",
        "第4行：4层：15次",
        "第5行：5层：31次"
      ],
      "expected": [
        "1层：1次",
        "2层：3次",
        "3层：7次",
        "4层：15次",
        "5层：31次"
      ]
    }
  },
  {
    "id": "py-selection-sort",
    "no": "24",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "选择排序每趟",
    "tagline": "每趟选最小并交换",
    "level": "进阶",
    "minutes": 15,
    "points": 10,
    "summary": "对 5 个数做选择排序，输出每一趟后的序列和最终结果。",
    "scenario": "对 [54,17,76,31,22] 进行升序选择排序：每趟找出未排序部分的最小值，与未排序部分第一个数交换。请输出第 1～4 趟后的序列，最后输出排序完成后的序列。",
    "checkpoints": [
      "第1行：第1趟：17 54 76 31 22",
      "第2行：第2趟：17 22 76 31 54",
      "第3行：第3趟：17 22 31 76 54",
      "第4行：第4趟：17 22 31 54 76",
      "第5行：排序完成：17 22 31 54 76"
    ],
    "guide": [
      "外层 i 从 0 到 len(nums)-2；每趟在 i 到末尾中找最小值下标 m。",
      "交换 nums[i] 与 nums[m]。",
      "每趟输出“第i趟：序列”，最后输出“排序完成：序列”。"
    ],
    "hints": [
      "内层只从未排序部分找最小值。",
      "每趟交换后立刻输出当前 nums。"
    ],
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-21-选择排序每趟.py",
        "filename": "python-21-选择排序每趟.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-21-选择排序每趟-参考答案.py",
        "filename": "python-21-选择排序每趟-参考答案.py"
      }
    ],
    "fileLabel": "python-21-选择排序每趟.py",
    "starterCode": "nums = [54, 17, 76, 31, 22]\n# 每趟输出：第i趟：序列；最后输出：排序完成：序列\n# TODO：在这里写代码\n",
    "answerCode": "nums = [54, 17, 76, 31, 22]\nfor i in range(len(nums) - 1):\n    m = i\n    for j in range(i + 1, len(nums)):\n        if nums[j] < nums[m]:\n            m = j\n    nums[i], nums[m] = nums[m], nums[i]\n    print(f\"第{i + 1}趟：\" + \" \".join(map(str, nums)))\nprint(\"排序完成：\" + \" \".join(map(str, nums)))\n",
    "expectedOutput": "第1趟：17 54 76 31 22\n第2趟：17 22 76 31 54\n第3趟：17 22 31 76 54\n第4趟：17 22 31 54 76\n排序完成：17 22 31 54 76",
    "pyodideOnly": true,
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：第1趟：17 54 76 31 22",
        "第2行：第2趟：17 22 76 31 54",
        "第3行：第3趟：17 22 31 76 54",
        "第4行：第4趟：17 22 31 54 76",
        "第5行：排序完成：17 22 31 54 76"
      ],
      "expected": [
        "第1趟：17 54 76 31 22",
        "第2趟：17 22 76 31 54",
        "第3趟：17 22 31 76 54",
        "第4趟：17 22 31 54 76",
        "排序完成：17 22 31 54 76"
      ]
    }
  },
  {
    "id": "py-odd-even-sum",
    "no": "25",
    "kind": "python",
    "kindLabel": "Python 操作题",
    "module": "python",
    "title": "奇偶数和",
    "tagline": "循环 + if 分支",
    "level": "基础",
    "minutes": 10,
    "points": 10,
    "summary": "求 1～100 中所有奇数的和、偶数的和、各自的个数，以及总和。",
    "scenario": "遍历 1～100，分别累加奇数和、偶数和，并统计奇数个数和偶数个数，最后输出五个统计值。",
    "checkpoints": [
      "第1行：奇数和：2500",
      "第2行：偶数和：2550",
      "第3行：奇数个数：50",
      "第4行：偶数个数：50",
      "第5行：总和：5050"
    ],
    "guide": [
      "用 range(1, 101) 遍历，i % 2 == 0 判断偶数。",
      "分别累加 odd_sum、even_sum，并统计个数。",
      "最后输出五行结果。"
    ],
    "hints": [
      "1～100 中奇数、偶数各有 50 个。",
      "总和可以写成 odd_sum + even_sum。"
    ],
    "files": [
      {
        "label": "下载 .py 素材",
        "href": "assets/labs/python/python-22-奇偶数和.py",
        "filename": "python-22-奇偶数和.py",
        "primary": true
      },
      {
        "label": "下载参考答案 .py",
        "href": "assets/labs/python/python-22-奇偶数和-参考答案.py",
        "filename": "python-22-奇偶数和-参考答案.py"
      }
    ],
    "fileLabel": "python-22-奇偶数和.py",
    "starterCode": "# 统计 1～100 的奇数、偶数的和与个数，并输出总和\n# TODO：在这里写代码\n",
    "answerCode": "odd_sum = even_sum = odd_count = even_count = 0\nfor i in range(1, 101):\n    if i % 2 == 0:\n        even_sum += i\n        even_count += 1\n    else:\n        odd_sum += i\n        odd_count += 1\nprint(f\"奇数和：{odd_sum}\")\nprint(f\"偶数和：{even_sum}\")\nprint(f\"奇数个数：{odd_count}\")\nprint(f\"偶数个数：{even_count}\")\nprint(f\"总和：{odd_sum + even_sum}\")\n",
    "expectedOutput": "奇数和：2500\n偶数和：2550\n奇数个数：50\n偶数个数：50\n总和：5050",
    "pyodideOnly": true,
    "grader": {
      "mode": "lines",
      "labels": [
        "第1行：奇数和：2500",
        "第2行：偶数和：2550",
        "第3行：奇数个数：50",
        "第4行：偶数个数：50",
        "第5行：总和：5050"
      ],
      "expected": [
        "奇数和：2500",
        "偶数和：2550",
        "奇数个数：50",
        "偶数个数：50",
        "总和：5050"
      ]
    }
  },
  {
    "id": "excel-jump-rope",
    "no": "26",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "跳绳两轮得分统计",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "校跳绳比赛记录了 12 名同学两轮一分钟跳绳的得分。请计算总分、排序并统计。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2+D2 计算每位同学的总分。",
      "将“数据表”按“总分”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部同学总分。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均总分（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计总分不低于 90 分的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-跳绳两轮得分统计-素材.xlsx",
        "filename": "excel-跳绳两轮得分统计-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-跳绳两轮得分统计-参考答案.xlsx",
        "filename": "excel-跳绳两轮得分统计-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2+D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=90\")"
        }
      ],
      "expected": [
        [
          "总分合计",
          "1010"
        ],
        [
          "平均总分",
          "84.17"
        ],
        [
          "总分不低于 90 分的人数",
          "3"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：100, 95, 90。"
    }
  },
  {
    "id": "excel-environment-quiz",
    "no": "27",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "环保知识竞赛成绩统计",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "环保社团组织了环保知识竞赛，12 名同学参加了笔试和抢答两个环节。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2+D2 计算每位同学的总分。",
      "将“数据表”按“总分”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部同学总分。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均总分（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计总分不低于 80 分的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-环保知识竞赛成绩统计-素材.xlsx",
        "filename": "excel-环保知识竞赛成绩统计-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-环保知识竞赛成绩统计-参考答案.xlsx",
        "filename": "excel-环保知识竞赛成绩统计-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2+D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=80\")"
        }
      ],
      "expected": [
        [
          "总分合计",
          "971"
        ],
        [
          "平均总分",
          "80.92"
        ],
        [
          "总分不低于 80 分的人数",
          "6"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：102, 101, 91。"
    }
  },
  {
    "id": "excel-ethics-quiz",
    "no": "28",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "文明礼仪知识测试",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "学校开展文明礼仪主题测试，12 名同学的测试数据如下。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2+D2 计算每位同学的总分。",
      "将“数据表”按“总分”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部同学总分。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均总分（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计总分不低于 80 分的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-文明礼仪知识测试-素材.xlsx",
        "filename": "excel-文明礼仪知识测试-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-文明礼仪知识测试-参考答案.xlsx",
        "filename": "excel-文明礼仪知识测试-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2+D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=80\")"
        }
      ],
      "expected": [
        [
          "总分合计",
          "905"
        ],
        [
          "平均总分",
          "75.42"
        ],
        [
          "总分不低于 80 分的人数",
          "4"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：95, 95, 82。"
    }
  },
  {
    "id": "excel-hero-character",
    "no": "29",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "汉字听写大赛",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "语文组举办汉字听写大赛，记录 12 名同学初赛与复赛的得分。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2+D2 计算每位同学的总分。",
      "将“数据表”按“总分”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部同学总分。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均总分（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计总分不低于 80 分的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-汉字听写大赛-素材.xlsx",
        "filename": "excel-汉字听写大赛-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-汉字听写大赛-参考答案.xlsx",
        "filename": "excel-汉字听写大赛-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2+D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=80\")"
        }
      ],
      "expected": [
        [
          "总分合计",
          "1035"
        ],
        [
          "平均总分",
          "86.25"
        ],
        [
          "总分不低于 80 分的人数",
          "9"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：99, 98, 95。"
    }
  },
  {
    "id": "excel-mental-quiz",
    "no": "30",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "心理健康知识竞赛",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "心理健康月活动举行了知识竞赛，12 名同学的两类题得分如下。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2+D2 计算每位同学的总分。",
      "将“数据表”按“总分”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部同学总分。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均总分（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计总分不低于 80 分的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-心理健康知识竞赛-素材.xlsx",
        "filename": "excel-心理健康知识竞赛-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-心理健康知识竞赛-参考答案.xlsx",
        "filename": "excel-心理健康知识竞赛-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2+D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=80\")"
        }
      ],
      "expected": [
        [
          "总分合计",
          "998"
        ],
        [
          "平均总分",
          "83.17"
        ],
        [
          "总分不低于 80 分的人数",
          "8"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：98, 97, 92。"
    }
  },
  {
    "id": "excel-lab-assessment",
    "no": "31",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "生物实验操作考核",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "生物实验室对 12 名同学进行了两项实验操作考核。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2+D2 计算每位同学的总分。",
      "将“数据表”按“总分”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部同学总分。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均总分（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计总分不低于 80 分的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-生物实验操作考核-素材.xlsx",
        "filename": "excel-生物实验操作考核-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-生物实验操作考核-参考答案.xlsx",
        "filename": "excel-生物实验操作考核-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2+D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=80\")"
        }
      ],
      "expected": [
        [
          "总分合计",
          "977"
        ],
        [
          "平均总分",
          "81.42"
        ],
        [
          "总分不低于 80 分的人数",
          "4"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：102, 96, 94。"
    }
  },
  {
    "id": "excel-labor-practice",
    "no": "32",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "劳动技能考核",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "劳动教育课对 12 名同学的手工制作和家务实践进行评分。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2+D2 计算每位同学的总分。",
      "将“数据表”按“总分”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部同学总分。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均总分（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计总分不低于 80 分的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-劳动技能考核-素材.xlsx",
        "filename": "excel-劳动技能考核-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-劳动技能考核-参考答案.xlsx",
        "filename": "excel-劳动技能考核-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2+D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=80\")"
        }
      ],
      "expected": [
        [
          "总分合计",
          "991"
        ],
        [
          "平均总分",
          "82.58"
        ],
        [
          "总分不低于 80 分的人数",
          "6"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：97, 93, 89。"
    }
  },
  {
    "id": "excel-sports-points",
    "no": "33",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "校运会个人积分",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "校运会 12 名运动员的径赛、田赛得分已登记，请完成统计。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2+D2 计算每位同学的总分。",
      "将“数据表”按“总分”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部同学总分。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均总分（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计总分不低于 80 分的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-校运会个人积分-素材.xlsx",
        "filename": "excel-校运会个人积分-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-校运会个人积分-参考答案.xlsx",
        "filename": "excel-校运会个人积分-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2+D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=80\")"
        }
      ],
      "expected": [
        [
          "总分合计",
          "937"
        ],
        [
          "平均总分",
          "78.08"
        ],
        [
          "总分不低于 80 分的人数",
          "7"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：96, 90, 89。"
    }
  },
  {
    "id": "excel-reading-quiz",
    "no": "34",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "课外阅读竞赛",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "校园读书节举办课外阅读竞赛，12 名同学的必读、选读成绩如下。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2+D2 计算每位同学的总分。",
      "将“数据表”按“总分”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部同学总分。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均总分（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计总分不低于 80 分的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-课外阅读竞赛-素材.xlsx",
        "filename": "excel-课外阅读竞赛-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-课外阅读竞赛-参考答案.xlsx",
        "filename": "excel-课外阅读竞赛-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2+D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=80\")"
        }
      ],
      "expected": [
        [
          "总分合计",
          "964"
        ],
        [
          "平均总分",
          "80.33"
        ],
        [
          "总分不低于 80 分的人数",
          "5"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：102, 95, 89。"
    }
  },
  {
    "id": "excel-it-quiz",
    "no": "35",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "网络安全知识测试",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "学校开展网络安全知识测试，12 名同学完成选择与实操两部分。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2+D2 计算每位同学的总分。",
      "将“数据表”按“总分”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部同学总分。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均总分（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计总分不低于 80 分的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-网络安全知识测试-素材.xlsx",
        "filename": "excel-网络安全知识测试-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-网络安全知识测试-参考答案.xlsx",
        "filename": "excel-网络安全知识测试-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2+D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=80\")"
        }
      ],
      "expected": [
        [
          "总分合计",
          "958"
        ],
        [
          "平均总分",
          "79.83"
        ],
        [
          "总分不低于 80 分的人数",
          "6"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：96, 93, 91。"
    }
  },
  {
    "id": "excel-flea-market",
    "no": "36",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "校园跳蚤市场义卖",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "校园跳蚤市场有 12 笔义卖记录。请计算金额，排序并完成汇总。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2*D2 计算每笔的金额（元）。",
      "将“数据表”按“金额（元）”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部金额的合计。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均每笔金额（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计金额不低于 150 元的笔数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-校园跳蚤市场义卖-素材.xlsx",
        "filename": "excel-校园跳蚤市场义卖-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-校园跳蚤市场义卖-参考答案.xlsx",
        "filename": "excel-校园跳蚤市场义卖-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2*D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=150\")"
        }
      ],
      "expected": [
        [
          "总金额（元）",
          "1827"
        ],
        [
          "平均金额（元）",
          "152.25"
        ],
        [
          "金额不低于 150 元的笔数",
          "6"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：300, 288, 285。"
    }
  },
  {
    "id": "excel-farm-sale",
    "no": "37",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "校园农场蔬菜义卖",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "校园农场采收蔬菜进行义卖，记录了 12 笔销售。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2*D2 计算每笔的金额（元）。",
      "将“数据表”按“金额（元）”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部金额的合计。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均每笔金额（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计金额不低于 120 元的笔数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-校园农场蔬菜义卖-素材.xlsx",
        "filename": "excel-校园农场蔬菜义卖-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-校园农场蔬菜义卖-参考答案.xlsx",
        "filename": "excel-校园农场蔬菜义卖-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2*D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=120\")"
        }
      ],
      "expected": [
        [
          "总金额（元）",
          "3019"
        ],
        [
          "平均金额（元）",
          "251.58"
        ],
        [
          "金额不低于 120 元的笔数",
          "9"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：510, 450, 420。"
    }
  },
  {
    "id": "excel-cultural-sale",
    "no": "38",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "校园文创产品义卖",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "文创社组织校园义卖，12 笔文创产品销售记录如下。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2*D2 计算每笔的金额（元）。",
      "将“数据表”按“金额（元）”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部金额的合计。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均每笔金额（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计金额不低于 150 元的笔数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-校园文创产品义卖-素材.xlsx",
        "filename": "excel-校园文创产品义卖-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-校园文创产品义卖-参考答案.xlsx",
        "filename": "excel-校园文创产品义卖-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2*D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=150\")"
        }
      ],
      "expected": [
        [
          "总金额（元）",
          "2000"
        ],
        [
          "平均金额（元）",
          "166.67"
        ],
        [
          "金额不低于 150 元的笔数",
          "4"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：480, 375, 350。"
    }
  },
  {
    "id": "excel-club-purchase",
    "no": "39",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "社团物资采购",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "社团联合会集中采购了 12 项物资，请统计各项金额。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2*D2 计算每笔的金额（元）。",
      "将“数据表”按“金额（元）”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部金额的合计。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均每笔金额（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计金额不低于 200 元的笔数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-社团物资采购-素材.xlsx",
        "filename": "excel-社团物资采购-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-社团物资采购-参考答案.xlsx",
        "filename": "excel-社团物资采购-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2*D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=200\")"
        }
      ],
      "expected": [
        [
          "总金额（元）",
          "1905"
        ],
        [
          "平均金额（元）",
          "158.75"
        ],
        [
          "金额不低于 200 元的笔数",
          "4"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：360, 360, 324。"
    }
  },
  {
    "id": "excel-lab-supplies",
    "no": "40",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "实验耗材领用统计",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "物理、化学实验室登记了 12 项耗材的领用数量和单价。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =C2*D2 计算每笔的金额（元）。",
      "将“数据表”按“金额（元）”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 SUM 计算全部金额的合计。",
      "在“统计结果”B3 用 ROUND(AVERAGE(...),2) 计算平均每笔金额（保留 2 位小数）。",
      "在“统计结果”B4 用 COUNTIF 统计金额不低于 100 元的笔数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-实验耗材领用统计-素材.xlsx",
        "filename": "excel-实验耗材领用统计-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-实验耗材领用统计-参考答案.xlsx",
        "filename": "excel-实验耗材领用统计-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=C2*D2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=SUM(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),2)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=100\")"
        }
      ],
      "expected": [
        [
          "总金额（元）",
          "1075"
        ],
        [
          "平均金额（元）",
          "89.58"
        ],
        [
          "金额不低于 100 元的笔数",
          "4"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：280, 140, 140。"
    }
  },
  {
    "id": "excel-morning-run",
    "no": "41",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "跑操出勤率统计",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "学生处统计了 12 个班的跑操应到、实到天数，请计算出勤率并汇总。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =D2/C2 计算每位同学的出勤率，并设置为百分比格式。",
      "将“数据表”按“出勤率”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 ROUND(AVERAGE(...),3) 计算平均出勤率。",
      "在“统计结果”B3 用 MAX 计算最高出勤率。",
      "在“统计结果”B4 用 COUNTIF 统计出勤率不低于 100% 的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-跑操出勤率统计-素材.xlsx",
        "filename": "excel-跑操出勤率统计-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-跑操出勤率统计-参考答案.xlsx",
        "filename": "excel-跑操出勤率统计-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=D2/C2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),3)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=MAX(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=1.0\")"
        }
      ],
      "expected": [
        [
          "平均出勤率",
          "85.8%"
        ],
        [
          "最高出勤率",
          "100.0%"
        ],
        [
          "出勤率不低于 100% 的人数",
          "2"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：1.0, 1.0, 0.956522。"
    }
  },
  {
    "id": "excel-reading-checkin",
    "no": "42",
    "kind": "excel",
    "kindLabel": "Excel / WPS 操作题",
    "module": "excel",
    "title": "阅读打卡完成率",
    "tagline": "公式填充 · 排序 · 汇总函数",
    "level": "基础",
    "minutes": 14,
    "points": 10,
    "summary": "在 WPS 表格 / Excel 中完成数据表计算列、按结果降序排序，并计算 3 个汇总指标。",
    "scenario": "班级开展 21 天阅读打卡活动，记录了 12 名同学的计划与完成天数。",
    "checkpoints": [
      "在“数据表”E2:E13 用 =D2/C2 计算每位同学的完成率，并设置为百分比格式。",
      "将“数据表”按“完成率”从高到低排序（整行记录一起移动）。",
      "在“统计结果”B2 用 ROUND(AVERAGE(...),3) 计算平均完成率。",
      "在“统计结果”B3 用 MAX 计算最高完成率。",
      "在“统计结果”B4 用 COUNTIF 统计完成率不低于 100% 的人数。"
    ],
    "guide": [
      "下载素材并另存为自己的工作簿。",
      "在 E2 输入结果列公式，向下填充到 E13。",
      "选中 A1:E13，按结果列降序排序；再到“统计结果”工作表完成 3 个汇总公式。"
    ],
    "hints": [
      "E2 的公式要写相对引用，向下填充后才能逐行改变引用。",
      "COUNTIF 条件中的比较符号和数字要用英文双引号括起来。"
    ],
    "files": [
      {
        "label": "下载 Excel 素材",
        "href": "assets/labs/excel/excel-阅读打卡完成率-素材.xlsx",
        "filename": "excel-阅读打卡完成率-素材.xlsx",
        "primary": true
      },
      {
        "label": "下载参考答案工作簿",
        "href": "assets/labs/excel/excel-阅读打卡完成率-参考答案.xlsx",
        "filename": "excel-阅读打卡完成率-参考答案.xlsx"
      }
    ],
    "solution": {
      "formulas": [
        {
          "where": "数据表!E2",
          "formula": "=D2/C2"
        },
        {
          "where": "统计结果!B2",
          "formula": "=ROUND(AVERAGE(数据表!E2:E13),3)"
        },
        {
          "where": "统计结果!B3",
          "formula": "=MAX(数据表!E2:E13)"
        },
        {
          "where": "统计结果!B4",
          "formula": "=COUNTIF(数据表!E2:E13,\">=1.0\")"
        }
      ],
      "expected": [
        [
          "平均完成率",
          "86.5%"
        ],
        [
          "最高完成率",
          "100.0%"
        ],
        [
          "完成率不低于 100% 的人数",
          "2"
        ]
      ],
      "extra": "排序后前 3 笔的结果为：1.0, 1.0, 0.952381。"
    }
  },
  {
    "id": "access-volunteer",
    "no": "43",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "志愿服务管理",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成志愿服务管理三个查询。",
    "scenario": "学校开展“志愿活动”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-03-志愿服务管理-数据源.xlsx",
        "filename": "access-03-志愿服务管理-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-03-志愿服务管理-查询参考答案.sql",
        "filename": "access-03-志愿服务管理-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "校园保洁 4、文明引导 3、助学辅导 2、社区服务 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-sports-meet",
    "no": "44",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "校运会报名",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成校运会报名三个查询。",
    "scenario": "学校开展“校运会”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-04-校运会报名-数据源.xlsx",
        "filename": "access-04-校运会报名-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-04-校运会报名-查询参考答案.sql",
        "filename": "access-04-校运会报名-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "田赛 4、径赛 3、球类 2、趣味项目 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-lab-booking",
    "no": "45",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "实验室预约",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成实验室预约三个查询。",
    "scenario": "学校开展“实验预约”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-05-实验室预约-数据源.xlsx",
        "filename": "access-05-实验室预约-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-05-实验室预约-查询参考答案.sql",
        "filename": "access-05-实验室预约-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "物理实验 4、化学实验 3、生物实验 2、创客实验 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-computer-room",
    "no": "46",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "机房预约",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成机房预约三个查询。",
    "scenario": "学校开展“机房使用”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-06-机房预约-数据源.xlsx",
        "filename": "access-06-机房预约-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-06-机房预约-查询参考答案.sql",
        "filename": "access-06-机房预约-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "编程学习 4、网页制作 3、数据处理 2、网络安全 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-pe-course",
    "no": "47",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "体育选课",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成体育选课三个查询。",
    "scenario": "学校开展“体育选课”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-07-体育选课-数据源.xlsx",
        "filename": "access-07-体育选课-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-07-体育选课-查询参考答案.sql",
        "filename": "access-07-体育选课-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "篮球 4、足球 3、羽毛球 2、健美操 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-lecture",
    "no": "48",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "讲座报名",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成讲座报名三个查询。",
    "scenario": "学校开展“专题讲座”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-08-讲座报名-数据源.xlsx",
        "filename": "access-08-讲座报名-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-08-讲座报名-查询参考答案.sql",
        "filename": "access-08-讲座报名-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "科技前沿 4、心理健康 3、生涯规划 2、文化历史 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-study-tour",
    "no": "49",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "研学活动报名",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成研学活动报名三个查询。",
    "scenario": "学校开展“研学实践”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-09-研学活动报名-数据源.xlsx",
        "filename": "access-09-研学活动报名-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-09-研学活动报名-查询参考答案.sql",
        "filename": "access-09-研学活动报名-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "科技馆 4、博物馆 3、植物园 2、历史馆 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-book-club",
    "no": "50",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "读书会报名",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成读书会报名三个查询。",
    "scenario": "学校开展“读书会”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-10-读书会报名-数据源.xlsx",
        "filename": "access-10-读书会报名-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-10-读书会报名-查询参考答案.sql",
        "filename": "access-10-读书会报名-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "小说 4、散文 3、科普 2、历史 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-mental-health",
    "no": "51",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "心理健康活动",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成心理健康活动三个查询。",
    "scenario": "学校开展“心理活动”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-11-心理健康活动-数据源.xlsx",
        "filename": "access-11-心理健康活动-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-11-心理健康活动-查询参考答案.sql",
        "filename": "access-11-心理健康活动-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "团体辅导 4、心理讲座 3、工作坊 2、沙盘体验 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-innovation",
    "no": "52",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "科技创新大赛",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成科技创新大赛三个查询。",
    "scenario": "学校开展“科创大赛”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-12-科技创新大赛-数据源.xlsx",
        "filename": "access-12-科技创新大赛-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-12-科技创新大赛-查询参考答案.sql",
        "filename": "access-12-科技创新大赛-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "发明创造 4、科学论文 3、科技实践 2、创意设计 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-dubbing",
    "no": "53",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "英语配音比赛",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成英语配音比赛三个查询。",
    "scenario": "学校开展“英语配音”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-13-英语配音比赛-数据源.xlsx",
        "filename": "access-13-英语配音比赛-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-13-英语配音比赛-查询参考答案.sql",
        "filename": "access-13-英语配音比赛-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "电影片段 4、动画片段 3、纪录片片段 2、音乐剧片段 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-singing",
    "no": "54",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "校园歌手赛",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成校园歌手赛三个查询。",
    "scenario": "学校开展“歌手大赛”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-14-校园歌手赛-数据源.xlsx",
        "filename": "access-14-校园歌手赛-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-14-校园歌手赛-查询参考答案.sql",
        "filename": "access-14-校园歌手赛-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "流行 4、民谣 3、美声 2、原创 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-painting",
    "no": "55",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "书画比赛",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成书画比赛三个查询。",
    "scenario": "学校开展“书画比赛”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-15-书画比赛-数据源.xlsx",
        "filename": "access-15-书画比赛-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-15-书画比赛-查询参考答案.sql",
        "filename": "access-15-书画比赛-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "书法 4、国画 3、版画 2、水彩 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-coding",
    "no": "56",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "程序设计比赛",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成程序设计比赛三个查询。",
    "scenario": "学校开展“编程比赛”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-16-程序设计比赛-数据源.xlsx",
        "filename": "access-16-程序设计比赛-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-16-程序设计比赛-查询参考答案.sql",
        "filename": "access-16-程序设计比赛-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "Python 4、C++ 3、算法挑战 2、网页设计 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-club-selection",
    "no": "57",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "社团选课",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成社团选课三个查询。",
    "scenario": "学校开展“社团选课”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-17-社团选课-数据源.xlsx",
        "filename": "access-17-社团选课-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-17-社团选课-查询参考答案.sql",
        "filename": "access-17-社团选课-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "科技 4、艺术 3、体育 2、公益 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-shuttle",
    "no": "58",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "校车预约",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成校车预约三个查询。",
    "scenario": "学校开展“校车预约”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-18-校车预约-数据源.xlsx",
        "filename": "access-18-校车预约-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-18-校车预约-查询参考答案.sql",
        "filename": "access-18-校车预约-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "1号线 4、2号线 3、3号线 2、4号线 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-canteen",
    "no": "59",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "食堂帮厨",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成食堂帮厨三个查询。",
    "scenario": "学校开展“帮厨体验”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-19-食堂帮厨-数据源.xlsx",
        "filename": "access-19-食堂帮厨-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-19-食堂帮厨-查询参考答案.sql",
        "filename": "access-19-食堂帮厨-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "择菜 4、配餐 3、清洁 2、秩序维护 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  },
  {
    "id": "access-library-buy",
    "no": "60",
    "kind": "access",
    "kindLabel": "Access 操作题",
    "module": "access",
    "title": "图书采购需求",
    "tagline": "导入三表、建关系、3 个查询",
    "level": "进阶",
    "minutes": 18,
    "points": 10,
    "summary": "从三张工作表新建 Access 数据库，建立 学生→记录、项目→记录 的一对多关系，并完成图书采购需求三个查询。",
    "scenario": "学校开展“图书采购”相关工作，已整理 学生、项目、记录 三张工作表。请从空白 Access 数据库开始导入数据，建立关系并完成三个查询。",
    "checkpoints": [
      "新建数据库，导入“学生”“项目”“记录”三张表，勾选“第一行包含列标题”，并把 学号 / 项目编号 / 记录编号 设为主键。",
      "建立“学生 → 记录”“项目 → 记录”的一对多关系，并勾选“实施参照完整性”。",
      "创建“已完成明细”查询：显示姓名、项目名称、日期；只保留“已完成”，按日期升序。",
      "创建“各类别完成数量”查询：按项目类别分组，统计记录数并命名为“完成数量”，按数量降序。",
      "创建“待处理名单”查询：显示姓名、项目名称、日期；只保留“待处理”，按日期降序。"
    ],
    "guide": [
      "新建空白 Access 数据库。",
      "依次导入“学生”“项目”“记录”三张工作表，勾选“第一行包含列标题”，设置对应主键。",
      "在“关系”中建立 学生→记录、项目→记录 的一对多关系，勾选“实施参照完整性”。",
      "在查询设计中完成三个查询，逐个运行、保存。"
    ],
    "hints": [
      "“学生”和“项目”是一端，“记录”是多端；把主键拖到对应的外键。",
      "多表查询要把三张表都加入，并确认表间连线存在。",
      "分组统计时 SELECT 中只放类别和 COUNT(*)，按数量降序。"
    ],
    "files": [
      {
        "label": "下载 Access 数据源工作簿",
        "href": "assets/labs/access/access-20-图书采购需求-数据源.xlsx",
        "filename": "access-20-图书采购需求-数据源.xlsx",
        "primary": true
      },
      {
        "label": "下载查询参考答案 .sql",
        "href": "assets/labs/access/access-20-图书采购需求-查询参考答案.sql",
        "filename": "access-20-图书采购需求-查询参考答案.sql"
      }
    ],
    "solution": {
      "sql": [
        {
          "name": "已完成明细",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '已完成'\nORDER BY 记录.日期 ASC;"
        },
        {
          "name": "各类别完成数量",
          "sql": "SELECT 项目.类别, COUNT(*) AS 完成数量\nFROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号\nWHERE 记录.状态 = '已完成'\nGROUP BY 项目.类别\nORDER BY COUNT(*) DESC;"
        },
        {
          "name": "待处理名单",
          "sql": "SELECT 学生.姓名, 项目.项目名称, 记录.日期\nFROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)\n     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号\nWHERE 记录.状态 = '待处理'\nORDER BY 记录.日期 DESC;"
        }
      ],
      "expected": [
        [
          "已完成明细",
          "10 条，按日期升序"
        ],
        [
          "各类别完成数量",
          "文学 4、科技 3、历史 2、艺术 1"
        ],
        [
          "待处理名单",
          "5 条，按日期降序"
        ]
      ],
      "extra": "学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。"
    }
  }
]);
})();
