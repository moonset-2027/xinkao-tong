/* 信考通 · 上机操作题
 * 四道完整操作题：Python ×2、Excel ×1、Access ×1。
 * 素材与参考答案在 assets/labs 下；Python 题可由本地服务器在线运行判分。
 */
(function () {
  const XXK = window.XXK;
  XXK.labs = [
    {
      id: 'py-score',
      no: '01',
      kind: 'python',
      kindLabel: 'Python 操作题',
      module: 'python',
      title: '成绩统计',
      tagline: '5 个输出，一一算对',
      level: '基础',
      minutes: 12,
      points: 10,
      summary: '给你 8 名同学的信息技术模拟成绩，用 Python 算总分、平均分、优秀人数、最高分和最低分。',
      scenario: '某次信息技术模拟测试后，老师拿到了 8 名同学的成绩：88、76、92、58、95、81、67、90。请你补全程序，输出这组成绩的统计结果。',
      checkpoints: [
        '总分：647',
        '平均分：80.9（保留 1 位小数）',
        '优秀人数：3',
        '最高分：95',
        '最低分：58'
      ],
      guide: [
        '读题，确认 scores 里有 8 个成绩，不要改动数据。',
        '用 sum(scores) 算总分，再用 print() 按“总分：<结果>”输出。',
        '用“总分 ÷ 人数”算平均分；输出时用 f-string 的 :.1f 或格式化保留 1 位小数。',
        '用循环或生成式统计 90 分及以上的人数。',
        '用 max()、min() 求最高分、最低分，逐行输出。'
      ],
      hints: [
        '平均分要用 `/`，不要用整除 `//`。',
        '人数是 len(scores)；90 分及以上写作 s >= 90。',
        '输出格式要一模一样：中文冒号、标签名和顺序都不能错。',
        '可以把总分先存到变量里，平均分直接用它来算。'
      ],
      files: [
        { label: '下载 .py 素材', href: 'assets/labs/python/python-01-成绩统计.py', filename: 'python-01-成绩统计.py', primary: true },
        { label: '下载参考答案 .py', href: 'assets/labs/python/python-01-成绩统计-参考答案.py', filename: 'python-01-成绩统计-参考答案.py' }
      ],
      fileLabel: 'python-01-成绩统计.py',
      starterCode: `# 信考通 · Python 操作题（一）· 成绩统计
# 请保留下面的 scores 列表，补全代码并按题目格式输出。

scores = [88, 76, 92, 58, 95, 81, 67, 90]

# 1. 计算并输出总分，格式：总分：<结果>


# 2. 计算并输出平均分（保留 1 位小数），格式：平均分：<结果>


# 3. 统计并输出 90 分及以上的人数，格式：优秀人数：<结果>


# 4. 计算并输出最高分，格式：最高分：<结果>


# 5. 计算并输出最低分，格式：最低分：<结果>
`,
      answerCode: `# 参考答案 · Python 操作题（一）· 成绩统计
scores = [88, 76, 92, 58, 95, 81, 67, 90]

total = sum(scores)
print(f"总分：{total}")

avg = total / len(scores)
print(f"平均分：{avg:.1f}")

excellent = sum(1 for s in scores if s >= 90)
print(f"优秀人数：{excellent}")

print(f"最高分：{max(scores)}")
print(f"最低分：{min(scores)}")
`,
      expectedOutput: '总分：647\n平均分：80.9\n优秀人数：3\n最高分：95\n最低分：58'
    },
    {
      id: 'py-prime',
      no: '02',
      kind: 'python',
      kindLabel: 'Python 操作题',
      module: 'python',
      title: '素数统计',
      tagline: '循环 + 判断，找出 21 个素数',
      level: '基础',
      minutes: 15,
      points: 10,
      summary: '找出 100～200 之间（含 100 和 200）的所有素数，从小到大每行输出一个，最后统计个数。',
      scenario: '数学兴趣小组想统计 100～200 之间的素数。请你编写程序：找出所有素数，从小到大每行输出一个，最后一行输出素数个数。',
      checkpoints: [
        '程序能正常运行并产生输出',
        '找出 100～200 内全部 21 个素数，一个不少、一个不多',
        '从小到大、每行输出一个素数',
        '最后一行输出：素数个数：21',
        '代码中使用了循环和条件判断'
      ],
      guide: [
        '用 for n in range(100, 201) 逐个检查候选数。',
        '对每个 n，先用一个标记变量表示“暂时是素数”，再用 i 从 2 开始试除。',
        '发现 n % i == 0 时，把标记改为 False 并立刻 break。',
        '检查完后如果标记仍为 True，就把 n 加入列表并输出。',
        '所有素数输出完后，再用一行输出素数个数。'
      ],
      hints: [
        '试除可以只到 int(n ** 0.5) + 1，不必一直试到 n - 1。',
        '1 不是素数；这道题的范围从 100 开始，所以不用处理 1。',
        'break 只跳出内层试除循环，不要跳出外层枚举循环。',
        '先收集素数列表再统一输出，最容易控制“每行一个”和“最后一行个数”。'
      ],
      files: [
        { label: '下载 .py 素材', href: 'assets/labs/python/python-02-素数统计.py', filename: 'python-02-素数统计.py', primary: true },
        { label: '下载参考答案 .py', href: 'assets/labs/python/python-02-素数统计-参考答案.py', filename: 'python-02-素数统计-参考答案.py' }
      ],
      fileLabel: 'python-02-素数统计.py',
      starterCode: `# 信考通 · Python 操作题（二）· 素数统计
# 找出 100～200（含 100 和 200）之间的所有素数。
# 要求：从小到大、每行输出一个素数；最后一行输出：素数个数：<个数>
# 请补全下面的代码。

# TODO：在这里写代码
`,
      answerCode: `# 参考答案 · Python 操作题（二）· 素数统计
primes = []

for n in range(100, 201):
    is_prime = True
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            is_prime = False
            break
    if is_prime:
        primes.append(n)

for p in primes:
    print(p)
print(f"素数个数：{len(primes)}")
`,
      expectedOutput: '101\n103\n107\n109\n113\n127\n131\n137\n139\n149\n151\n157\n163\n167\n173\n179\n181\n191\n193\n197\n199\n素数个数：21'
    },
    {
      id: 'excel-reading',
      no: '03',
      kind: 'excel',
      kindLabel: 'Excel / WPS 操作题',
      module: 'excel',
      title: '校园阅读时长统计',
      tagline: 'IF、COUNTIF 与排序',
      level: '基础',
      minutes: 15,
      points: 10,
      summary: '给 16 名同学一周的阅读时长，补全“是否达标”“等级”两列，填写统计指标，并按阅读时长降序排序。',
      scenario: '学校开展“每天阅读 30 分钟”活动，团委记录了 16 名同学一周的课外阅读总时长。请你在 WPS 表格或 Excel 中完成数据统计。',
      checkpoints: [
        '在“阅读记录”的 E2:E17 用 IF 公式判断是否达标：≥30 分钟为“是”，否则为“否”。',
        '在“阅读记录”的 F2:F17 用嵌套 IF 公式计算等级：≥60 优秀、≥30 达标、其余待加油。',
        '在“阅读记录”中按“阅读时长（分钟）”从高到低排序（整行记录一起移动）。',
        '在“统计结果”的 B2、B3 用 SUM、AVERAGE 计算总阅读时长与平均阅读时长。',
        '在“统计结果”的 B4、B5 用 COUNTIF 统计达标人数与优秀人数。'
      ],
      guide: [
        '下载素材，用 WPS 表格或 Excel 打开，先“另存为”一份自己的版本。',
        '在“阅读记录”E2 输入 IF 公式，回车后拖动填充柄复制到 E17。',
        '在 F2 输入嵌套 IF 公式，再向下填充到 F17。',
        '选中 A1:F17 的全部数据，用“数据 → 排序”按“阅读时长（分钟）”降序；只选一列会把数据排乱。',
        '切到“统计结果”，在 B2:B5 分别用 SUM、AVERAGE、COUNTIF 填公式；最后检查并保存。'
      ],
      hints: [
        'IF 的三个参数是：条件、条件成立时的值、不成立时的值；文本要用英文双引号。',
        '等级判断应先判断“是否 ≥60”，再判断“是否 ≥30”，否则顺序会出错。',
        'COUNTIF 的区域是“阅读记录”的 E2:E17（是否达标）或 F2:F17（等级）。',
        '跨工作表引用要带工作表名，例如 阅读记录!D2:D17。'
      ],
      files: [
        { label: '下载 Excel 素材', href: 'assets/labs/excel/excel-01-校园阅读时长统计-素材.xlsx', filename: 'excel-01-校园阅读时长统计-素材.xlsx', primary: true },
        { label: '下载参考答案工作簿', href: 'assets/labs/excel/excel-01-校园阅读时长统计-参考答案.xlsx', filename: 'excel-01-校园阅读时长统计-参考答案.xlsx' }
      ],
      solution: {
        formulas: [
          { where: '阅读记录!E2（是否达标）', formula: '=IF(D2>=30,"是","否")' },
          { where: '阅读记录!F2（等级）', formula: '=IF(D2>=60,"优秀",IF(D2>=30,"达标","待加油"))' },
          { where: '统计结果!B2（总阅读时长）', formula: '=SUM(阅读记录!D2:D17)' },
          { where: '统计结果!B3（平均阅读时长）', formula: '=AVERAGE(阅读记录!D2:D17)' },
          { where: '统计结果!B4（达标人数）', formula: '=COUNTIF(阅读记录!E2:E17,"是")' },
          { where: '统计结果!B5（优秀人数）', formula: '=COUNTIF(阅读记录!F2:F17,"优秀")' }
        ],
        expected: [
          ['总阅读时长（分钟）', '759'],
          ['平均阅读时长（分钟）', '47.4375（可显示为 47.44）'],
          ['达标人数（≥30 分钟）', '13'],
          ['优秀人数（≥60 分钟）', '5']
        ],
        extra: '排序后的阅读时长依次为：76、72、67、62、60、55、52、49、45、41、39、37、33、28、25、18。'
      }
    },
    {
      id: 'access-club',
      no: '04',
      kind: 'access',
      kindLabel: 'Access 操作题',
      module: 'access',
      title: '社团报名管理',
      tagline: '导入数据、建关系、做查询',
      level: '进阶',
      minutes: 18,
      points: 10,
      summary: '从三张工作表新建 Access 数据库，建立表间关系，再完成报名明细、社团人数和待确认报名三个查询。',
      scenario: '新学期社团招新结束，学生会整理了三张表：学生、社团、报名。请你从空白 Access 数据库开始，导入数据并完成三个查询。',
      checkpoints: [
        '新建数据库，导入“学生”“社团”“报名”三张表，勾选“第一行包含列标题”，并设置 学号 / 社团编号 / 报名编号 为主键。',
        '建立“学生 → 报名”“社团 → 报名”的一对多关系，并勾选“实施参照完整性”。',
        '创建“报名明细”查询：显示学号、姓名、社团名称、报名日期、状态；只保留“已确认”，按报名日期升序。',
        '创建“社团报名人数”查询：按社团名称分组，统计报名记录数并命名为“报名人数”，按人数降序。',
        '创建“待确认报名”查询：显示姓名、社团名称、报名日期；只保留“待确认”，按报名日期降序。'
      ],
      guide: [
        '打开 Access，新建空白数据库，命名为“社团报名管理.accdb”。',
        '“外部数据 → 新数据源 → 从文件 → Excel”，依次导入“学生”“社团”“报名”三个工作表；每次勾选“第一行包含列标题”，并在向导中设置对应主键。',
        '打开“数据库工具 → 关系”，把 学生.学号 拖到 报名.学号，把 社团.社团编号 拖到 报名.社团编号；在“编辑关系”中勾选“实施参照完整性”后创建。',
        '“创建 → 查询设计”，添加需要的表，双击字段或把字段拖入设计网格，在“条件”行写条件，在“排序”行选升序/降序。',
        '第三个查询可按社团名称分组并统计人数。用 SQL 视图最直接，SQL 参考答案在右侧下载文件里。完成后逐个运行、保存、关闭数据库。'
      ],
      hints: [
        '导入 Excel 时，字段名在数据第一行，一定要勾选“第一行包含列标题”。',
        '“学生 → 报名”和“社团 → 报名”都是一对多：一端的主键拖到多端的外键。',
        '多表查询必须把三张表都加进来，并确认表之间的连接线已经存在。',
        '分组统计时，SELECT 中只放分组字段和统计函数；不要放没有分组的“姓名”。',
        '条件里的文本要用英文双引号，例如 "已确认"；日期若被导入为文本，也按 ISO 日期顺序排序。'
      ],
      files: [
        { label: '下载 Access 数据源工作簿', href: 'assets/labs/access/access-01-社团报名数据.xlsx', filename: 'access-01-社团报名数据.xlsx', primary: true },
        { label: '下载查询参考答案 .sql', href: 'assets/labs/access/access-01-查询参考答案.sql', filename: 'access-01-查询参考答案.sql' }
      ],
      solution: {
        sql: [
          { name: '报名明细', sql: 'SELECT 学生.学号, 学生.姓名, 社团.社团名称, 报名.报名日期, 报名.状态\nFROM (学生 INNER JOIN 报名 ON 学生.学号 = 报名.学号)\n     INNER JOIN 社团 ON 报名.社团编号 = 社团.社团编号\nWHERE 报名.状态 = "已确认"\nORDER BY 报名.报名日期 ASC;' },
          { name: '社团报名人数', sql: 'SELECT 社团.社团名称, COUNT(*) AS 报名人数\nFROM 社团 INNER JOIN 报名 ON 社团.社团编号 = 报名.社团编号\nGROUP BY 社团.社团名称\nORDER BY COUNT(*) DESC;' },
          { name: '待确认报名', sql: 'SELECT 学生.姓名, 社团.社团名称, 报名.报名日期\nFROM (学生 INNER JOIN 报名 ON 学生.学号 = 报名.学号)\n     INNER JOIN 社团 ON 报名.社团编号 = 社团.社团编号\nWHERE 报名.状态 = "待确认"\nORDER BY 报名.报名日期 DESC;' }
        ],
        expected: [
          ['报名明细（已确认）', '11 条，按报名日期升序'],
          ['社团报名人数', '摄影社 5、篮球社 4、机器人社 3、文学社 3、志愿服务社 3'],
          ['待确认报名', '6 条，从 2026-09-10 到 2026-09-02 降序']
        ],
        extra: '表记录数：学生 12 条、社团 5 条、报名 18 条（已确认 11、待确认 6、已取消 1）。'
      }
    }
  ];
})();
