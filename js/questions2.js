/* 信考通 · 原创仿真题库（下）：填空、排序、判断、多选 */
(function () {
  const XXK = window.XXK;
  const q = (XXK.questions = XXK.questions || []);

  /* ───────────── Python · 填空 / 读程序 ───────────── */
  q.push(
    {
      id: 'py-f01', module: 'python', type: 'fill', level: '基础', topic: '整除',
      stem: '下面程序输出什么？', code: 'print(17 // 5)',
      answers: ['3'], placeholder: '输入结果', explain: '`//` 是整除，17 ÷ 5 商 3 余 2，所以结果是 3。'
    },
    {
      id: 'py-f02', module: 'python', type: 'fill', level: '基础', topic: '取余',
      stem: '下面程序输出什么？', code: 'print(17 % 5)',
      answers: ['2'], placeholder: '输入结果', explain: '`%` 是取余数，17 ÷ 5 的余数是 2。'
    },
    {
      id: 'py-f03', module: 'python', type: 'fill', level: '基础', topic: 'for 循环',
      stem: '下面程序输出什么？', code: 's = 0\nfor i in range(1, 11):\n    s += i\nprint(s)',
      answers: ['55'], placeholder: '输入结果', explain: '`range(1, 11)` 产生 1 到 10，累加 1+2+…+10 = 55。'
    },
    {
      id: 'py-f04', module: 'python', type: 'fill', level: '基础', topic: '赋值运算',
      stem: '下面程序输出什么？', code: 'x = 5\nx *= 2\nx -= 3\nprint(x)',
      answers: ['7'], placeholder: '输入结果', explain: '`x *= 2` 后 x 为 10，再减 3 得 7。'
    },
    {
      id: 'py-f05', module: 'python', type: 'fill', level: '基础', topic: '字符串切片',
      stem: '下面程序输出什么？', code: 's = "12345"\nprint(s[2:5])',
      answers: ['345'], placeholder: '输入结果', explain: '下标从 0 开始，取下标 2、3、4，得到 `345`。'
    },
    {
      id: 'py-f06', module: 'python', type: 'fill', level: '基础', topic: '列表与求和',
      stem: '下面程序输出什么？', code: 'a = [2, 4, 6]\na[1] = 10\nprint(sum(a))',
      answers: ['18'], placeholder: '输入数字', explain: '列表变为 `[2, 10, 6]`，`sum(a)` = 18。'
    },
    {
      id: 'py-f07', module: 'python', type: 'fill', level: '基础', topic: '循环与判断',
      stem: '补全程序，统计 1～100 中偶数的个数，横线处应填什么？',
      code: 'cnt = 0\nfor i in range(1, 101):\n    if i % 2 == ____:\n        cnt += 1',
      answers: ['0'], placeholder: '填写一个数', explain: '`i % 2 == 0` 表示 i 是偶数；余数为 1 则是奇数。'
    },
    {
      id: 'py-f08', module: 'python', type: 'fill', level: '基础', topic: '循环与平均值',
      stem: '补全程序：输入 5 个整数并求平均值，横线处应填什么？',
      code: 'total = 0\nfor i in range(5):\n    total += int(input())\nprint(total / ____)',
      answers: ['5'], placeholder: '填写一个数', explain: '一共输入 5 个数，平均值 = 总和 ÷ 5。'
    },
    {
      id: 'py-f09', module: 'python', type: 'fill', level: '基础', topic: '整除取位',
      stem: '把两位数 n 的个位和十位交换（例如 23 变成 32），横线处应填什么？',
      code: 'a = n % 10\nb = ____\nprint(a * 10 + b)',
      answers: ['n // 10'], placeholder: '填写表达式', explain: '`n % 10` 得到个位；`n // 10` 得到十位，再个位×10 + 十位。'
    },
    {
      id: 'py-f10', module: 'python', type: 'fill', level: '基础', topic: '嵌套循环',
      stem: '下面程序输出什么？', code: 's = 0\nfor i in range(1, 4):\n    for j in range(i):\n        s += 1\nprint(s)',
      answers: ['6'], placeholder: '输入结果', explain: '外层 i 取 1、2、3，内层分别循环 1、2、3 次，共 1+2+3=6 次，s 最后为 6。'
    },
    {
      id: 'py-f11', module: 'python', type: 'fill', level: '基础', topic: 'while 循环',
      stem: '下面程序输出什么？', code: 'n = 12\nc = 0\nwhile n > 1:\n    n //= 2\n    c += 1\nprint(c)',
      answers: ['3'], placeholder: '输入结果', explain: 'n 的变化：12 → 6 → 3 → 1，循环执行 3 次后 `n > 1` 为假。'
    },
    {
      id: 'py-f12', module: 'python', type: 'fill', level: '基础', topic: '字符串切片',
      stem: '补全程序：判断字符串 s 是否为回文（正读反读相同），横线处应填什么？',
      code: 's = input()\nif s == s[____]:\n    print("是回文")',
      answers: ['::-1'], placeholder: '填写切片内容', explain: '`s[::-1]` 表示把字符串倒序，例如 `"abc"[::-1]` 得到 `"cba"`。'
    },
    {
      id: 'py-f13', module: 'python', type: 'fill', level: '基础', topic: '函数参数',
      stem: '下面程序输出什么？', code: 'def add(a, b=2):\n    return a + b\nprint(add(3))',
      answers: ['5'], placeholder: '输入结果', explain: '调用时只传了 a=3，b 使用默认值 2，所以返回 3+2=5。'
    },
    {
      id: 'py-f14', module: 'python', type: 'fill', level: '基础', topic: '布尔值',
      stem: '下面程序输出什么？', code: 'print(bool("0"))',
      answers: ['True'], placeholder: '输入结果', explain: '非空字符串在条件判断中都视为真，字符串 `"0"` 不是空字符串，所以是 `True`。'
    },
    {
      id: 'py-f15', module: 'python', type: 'fill', level: '基础', topic: '分支结构',
      stem: '输入三个数 a、b、c，输出其中的最大数。补全 `elif` 后的条件（填最简单的条件即可）。',
      code: 'if a >= b and a >= c:\n    m = a\nelif ____:\n    m = b\nelse:\n    m = c',
      answers: ['b >= c', 'b > c', 'c <= b', 'b>=c', 'b>c'], placeholder: '填写条件', explain: '当 a 不是最大时，只需比较 b 和 c：若 `b >= c`，b 就是最大；否则 c 最大。`b > c` 在此结构中也能得到正确结果。'
    },
    {
      id: 'py-f16', module: 'python', type: 'fill', level: '基础', topic: '枚举与素性判断',
      stem: '补全程序：判断 n 是否为素数，发现因数后把 flag 设为多少？',
      code: 'flag = True\nfor i in range(2, n):\n    if n % i == 0:\n        flag = ____\n        break',
      answers: ['False'], placeholder: '填写布尔值', explain: '在 2 到 n-1 中发现能整除 n 的数，说明 n 不是素数，flag 应为 `False`。'
    },
    {
      id: 'py-f17', module: 'python', type: 'fill', level: '基础', topic: '字符串遍历',
      stem: '下面程序输出什么？', code: 's = "ab12cd"\nn = 0\nfor ch in s:\n    if ch.isdigit():\n        n += 1\nprint(n)',
      answers: ['2'], placeholder: '输入结果', explain: '`isdigit()` 判断字符是否为数字，字符串中只有 1 和 2 是数字，所以 n=2。'
    },
    {
      id: 'py-f18', module: 'python', type: 'fill', level: '基础', topic: '类型转换',
      stem: '输入身高（如 1.75 米）后要与数字进行运算，`x = ____(input())` 中应填哪个函数名？',
      answers: ['float', 'float()'], placeholder: '填写函数名', explain: '`float()` 可以把字符串转成可以带小数的浮点数；`int("1.75")` 会报错。'
    },
    {
      id: 'py-f19', module: 'python', type: 'fill', level: '基础', topic: 'range 与 sum',
      stem: '下面程序输出什么？', code: 'print(sum(range(1, 10)))',
      answers: ['45'], placeholder: '输入结果', explain: '`range(1, 10)` 产生 1 到 9，相加得 45；不包含终点 10。'
    },
    {
      id: 'py-f20', module: 'python', type: 'fill', level: '基础', topic: '变量交换',
      stem: '下面程序输出什么？', code: 'a, b = 3, 4\na, b = b, a\nprint(a)',
      answers: ['4'], placeholder: '输入结果', explain: '`a, b = b, a` 交换了两个变量的值，所以 a 变为 4。'
    }
  );

  /* ───────────── 表格 · 填空 ───────────── */
  q.push(
    {
      id: 'ex-f01', module: 'excel', type: 'fill', level: '基础', topic: '求和函数',
      stem: '在 B9 中计算 B2:B8 的总和，请写出公式（以 = 开头）。',
      answers: ['=SUM(B2:B8)'], placeholder: '例如 =SUM(A1:A3)', explain: '`=SUM(B2:B8)` 对 B2 到 B8 求和；冒号表示连续区域。'
    },
    {
      id: 'ex-f02', module: 'excel', type: 'fill', level: '基础', topic: '平均值函数',
      stem: '在 C21 中计算 C2:C20 的平均值，请写出公式。',
      answers: ['=AVERAGE(C2:C20)'], placeholder: '写出完整公式', explain: '`=AVERAGE(C2:C20)` 是求平均值的公式。'
    },
    {
      id: 'ex-f03', module: 'excel', type: 'fill', level: '基础', topic: '最大值函数',
      stem: '在 D16 中找出 D2:D15 的最大值，请写出公式。',
      answers: ['=MAX(D2:D15)'], placeholder: '写出完整公式', explain: '`=MAX(D2:D15)` 返回区域中的最大值。'
    },
    {
      id: 'ex-f04', module: 'excel', type: 'fill', level: '基础', topic: '条件计数',
      stem: '统计 B2:B40 中“高一”出现的次数，请写出公式。',
      answers: ['=COUNTIF(B2:B40,"高一")', '=COUNTIF(B2:B40,"高一")'], placeholder: '注意文本条件要加双引号', explain: '`=COUNTIF(B2:B40,"高一")`：统计区域中满足条件的单元格个数。'
    },
    {
      id: 'ex-f05', module: 'excel', type: 'fill', level: '基础', topic: 'IF 函数',
      stem: 'E2 是成绩。若 E2≥60 显示“合格”，否则显示“不合格”，请写出公式。',
      answers: ['=IF(E2>=60,"合格","不合格")'], placeholder: '写出 IF 公式', explain: '`=IF(E2>=60,"合格","不合格")`。三个参数依次是条件、成立时的值、不成立时的值。'
    },
    {
      id: 'ex-f06', module: 'excel', type: 'fill', level: '进阶', topic: 'RANK 函数',
      stem: '对 G2:G30 中的总分按从高到低排名，把公式写在 H2 中。',
      answers: ['=RANK(G2,$G$2:$G$30,0)'], placeholder: '排名区域要绝对引用', explain: '`=RANK(G2,$G$2:$G$30,0)`；第 3 个参数 0 表示降序。排名区域要绝对引用，向下填充时才不会错位。'
    },
    {
      id: 'ex-f07', module: 'excel', type: 'fill', level: '基础', topic: '绝对引用',
      stem: 'F2 是统一折扣系数，要计算 D2 中“原价 B2 × 折扣 F2”。请写出 D2 的公式：B2 使用相对引用，F2 使用绝对引用（复制到其他单元格时列、行都不变）。',
      answers: ['=B2*$F$2'], placeholder: '使用绝对引用', explain: '`=B2*$F$2`：B2 随行变化（相对引用），$F$2 固定不变（绝对引用）。'
    },
    {
      id: 'ex-f08', module: 'excel', type: 'fill', level: '基础', topic: 'COUNT 函数',
      stem: '统计 C2:C30 中数值型成绩的个数（忽略空白和文本），请写出公式。',
      answers: ['=COUNT(C2:C30)'], placeholder: '写出函数公式', explain: '`COUNT` 只统计数值单元格；若要统计非空单元格（含文本），应使用 `COUNTA`。'
    },
    {
      id: 'ex-f09', module: 'excel', type: 'fill', level: '基础', topic: 'COUNTA 函数',
      stem: '统计 A2:A30 中已填写姓名的非空单元格个数，请写出公式。',
      answers: ['=COUNTA(A2:A30)'], placeholder: '写出函数公式', explain: '`COUNTA` 统计非空单元格的数量，文本姓名也会被计数。'
    },
    {
      id: 'ex-f10', module: 'excel', type: 'fill', level: '基础', topic: '占比计算',
      stem: 'B10 是总数，要计算 B2 占总数的比例（结果再设置为百分比格式），请写出 B2 对应单元格的公式。',
      answers: ['=B2/$B$10', '=B2/B$10'], placeholder: '总数单元格要固定', explain: '`=B2/$B$10` 让分子随行变化、分母始终固定为 B10。向下复制时结果才是每一行占总数的比例。'
    },
    {
      id: 'ex-f11', module: 'excel', type: 'fill', level: '基础', topic: '筛选',
      stem: '只显示“社团”为“计算机”的记录，且不删除其他数据，应使用什么功能？（填两个字）',
      answers: ['筛选'], placeholder: '两个字', explain: '使用“筛选”。筛选只隐藏不符合条件的行，不会删除原数据。'
    },
    {
      id: 'ex-f12', module: 'excel', type: 'fill', level: '基础', topic: '排序',
      stem: '按“总分”从高到低重新排列所有记录，应使用“数据”选项卡中的什么功能？（填两个字）',
      answers: ['排序'], placeholder: '两个字', explain: '“排序”功能可以按指定列重新排列记录，从高到低选择“降序”。'
    },
    {
      id: 'ex-f13', module: 'excel', type: 'fill', level: '基础', topic: '分类汇总',
      stem: '进行分类汇总前，必须先按分类字段进行什么操作？（填两个字）',
      answers: ['排序'], placeholder: '两个字', explain: '分类汇总前要先按分类字段排序，使同一类记录集中在一起。'
    },
    {
      id: 'ex-f14', module: 'excel', type: 'fill', level: '基础', topic: '数字格式',
      stem: '要让平均分保留两位小数，可在“设置单元格格式”中选择哪一类数字格式？（填两个字）',
      answers: ['数值'], placeholder: '两个字', explain: '在“设置单元格格式”的“数值”分类中，把小数位数设为 2。'
    },
    {
      id: 'ex-f15', module: 'excel', type: 'fill', level: '基础', topic: '图表',
      stem: '要展示各类别借阅量占借阅总量的比例，适合使用什么图？（填“饼”或“柱形”等图表名称）',
      answers: ['饼图', '饼状图', '饼'], placeholder: '例如：柱形图', explain: '各部分占整体的比例用饼图最直观。'
    },
    {
      id: 'ex-f16', module: 'excel', type: 'fill', level: '基础', topic: '条件格式',
      stem: '要让 C2:C30 中低于 60 的成绩自动显示为红色，应使用“开始”选项卡中的什么功能？',
      answers: ['条件格式'], placeholder: '四个字', explain: '“条件格式”可在满足指定条件时自动改变单元格的字体、填充等格式。'
    }
  );

  /* ───────────── Access · 填空 ───────────── */
  q.push(
    {
      id: 'ac-f01', module: 'access', type: 'fill', level: '基础', topic: '表与记录',
      stem: '在 Access 数据表中，一行称为一条什么？（填两个字）',
      answers: ['记录'], placeholder: '两个字', explain: '数据表的一行是一条记录，一列是一个字段。'
    },
    {
      id: 'ac-f02', module: 'access', type: 'fill', level: '基础', topic: '表与记录',
      stem: '在 Access 数据表中，一列称为一个什么？（填两个字）',
      answers: ['字段'], placeholder: '两个字', explain: '一列是一个字段，用来描述记录某一方面的属性。'
    },
    {
      id: 'ac-f03', module: 'access', type: 'fill', level: '基础', topic: '主键',
      stem: '能唯一标识表中每条记录的字段或字段组合，称为什么？（填两个字）',
      answers: ['主键', '主关键字'], placeholder: '两个字', explain: '主键（主关键字）的值不能重复、不能为空，用来唯一标识记录。'
    },
    {
      id: 'ac-f04', module: 'access', type: 'fill', level: '基础', topic: '字段类型',
      stem: '要保存 18 位身份证号，且可能含有字母 X，应选择哪种字段数据类型？（填“短文本”或“数字”等）',
      answers: ['短文本', '文本'], placeholder: '填写数据类型', explain: '身份证号是编码且可能含 X，应使用“短文本”，避免按数字处理时丢失精度或前导零。'
    },
    {
      id: 'ac-f05', module: 'access', type: 'fill', level: '基础', topic: '字段类型',
      stem: '要让 Access 自动为新记录生成不重复的编号，应选择哪种字段数据类型？',
      answers: ['自动编号'], placeholder: '填写数据类型', explain: '“自动编号”由系统自动生成唯一编号，常用作主键。'
    },
    {
      id: 'ac-f06', module: 'access', type: 'fill', level: '基础', topic: '导入数据',
      stem: '从 Excel 导入数据，若 Excel 第一行是字段名，应在导入向导中勾选什么？',
      answers: ['第一行包含列标题', '第一行作为列标题', '第一行包含列名', '第一行包含标题'], placeholder: '写出要勾选的选项', explain: '勾选“第一行包含列标题”，第一行就会成为表的字段名，而不会作为一条记录。'
    },
    {
      id: 'ac-f07', module: 'access', type: 'fill', level: '基础', topic: 'SQL 查询',
      stem: '查询“学生”表中成绩不低于 90 分的所有记录，写出 SQL 语句。',
      answers: ['SELECT * FROM 学生 WHERE 成绩 >= 90', 'SELECT * FROM 学生 WHERE 成绩>=90'], placeholder: 'SELECT … FROM … WHERE …', explain: '`SELECT * FROM 学生 WHERE 成绩 >= 90`。`*` 表示返回所有字段。'
    },
    {
      id: 'ac-f08', module: 'access', type: 'fill', level: '基础', topic: 'SQL 排序',
      stem: '按“总分”从高到低查询“学生”表中的所有记录，写出 SQL 语句。',
      answers: ['SELECT * FROM 学生 ORDER BY 总分 DESC'], placeholder: 'SELECT … ORDER BY …', explain: '`ORDER BY 总分 DESC` 表示按总分降序排列。'
    },
    {
      id: 'ac-f09', module: 'access', type: 'fill', level: '进阶', topic: 'SQL 分组',
      stem: '统计“学生”表中每个班级的人数，写出 SQL 语句。',
      answers: ['SELECT 班级, COUNT(*) FROM 学生 GROUP BY 班级'], placeholder: 'SELECT 班级, COUNT(*) … GROUP BY 班级', explain: '`GROUP BY 班级` 按班分组，`COUNT(*)` 统计每组的记录数。'
    },
    {
      id: 'ac-f10', module: 'access', type: 'fill', level: '进阶', topic: 'SQL 分组',
      stem: '计算“学生”表中每个班级的平均成绩，写出 SQL 语句。',
      answers: ['SELECT 班级, AVG(成绩) FROM 学生 GROUP BY 班级'], placeholder: 'SELECT 班级, AVG(成绩) …', explain: '`AVG(成绩)` 求平均值，配合 `GROUP BY 班级` 得到每个班的结果。'
    },
    {
      id: 'ac-f11', module: 'access', type: 'fill', level: '基础', topic: '文件类型',
      stem: 'Access 数据库文件的常见扩展名是什么？（带点，例如 .docx）',
      answers: ['.accdb', 'accdb'], placeholder: '例如 .docx', explain: 'Access 数据库文件通常使用 `.accdb` 扩展名。'
    },
    {
      id: 'ac-f12', module: 'access', type: 'fill', level: '基础', topic: '表关系',
      stem: '一个班级有多名学生，每名学生只属于一个班级。班级与学生之间是什么关系？（填“一对一”“一对多”或“多对多”）',
      answers: ['一对多'], placeholder: '一对一 / 一对多 / 多对多', explain: '一个班级对应多名学生，一名学生只对应一个班级，是“一对多”。'
    },
    {
      id: 'ac-f13', module: 'access', type: 'fill', level: '基础', topic: '查询条件',
      stem: '要查询成绩低于 60 分的学生，在查询设计网格“成绩”字段的“条件”行应输入什么？',
      answers: ['<60'], placeholder: '例如 >=80', explain: '在“成绩”字段的“条件”行输入 `<60`，运行时只显示成绩低于 60 的记录。'
    },
    {
      id: 'ac-f14', module: 'access', type: 'fill', level: '基础', topic: 'SQL 查询',
      stem: '查询“学生”表中高二3班学生的姓名和电话，写出 SQL 语句。',
      answers: ['SELECT 姓名, 电话 FROM 学生 WHERE 班级 = "高二3班"', "SELECT 姓名, 电话 FROM 学生 WHERE 班级 = '高二3班'"],
      placeholder: 'SELECT 字段 FROM 表 WHERE …', explain: '`SELECT 姓名, 电话 FROM 学生 WHERE 班级 = "高二3班"`。多个字段之间用英文逗号分隔，文本条件用引号括起来。'
    },
    {
      id: 'ac-f15', module: 'access', type: 'fill', level: '基础', topic: '视图',
      stem: '要修改表的结构（如字段名、字段类型、主键），应切换到 Access 的什么视图？',
      answers: ['设计视图', '设计'], placeholder: '例如 数据表视图', explain: '“设计视图”用来设计表结构；“数据表视图”用来查看、编辑记录。'
    },
    {
      id: 'ac-f16', module: 'access', type: 'fill', level: '基础', topic: '汇总查询',
      stem: '在查询中按班级分组并计算平均分，需要在查询设计网格中启用哪一行？',
      answers: ['总计', '汇总'], placeholder: '两个字', explain: '在 Access 查询设计的“总计”行，把分组的字段设为“分组”，把成绩字段设为“平均值”。'
    }
  );

  /* ───────────── 排序题 ───────────── */
  q.push(
    {
      id: 'py-o01', module: 'python', type: 'order', level: '基础', topic: '上机流程',
      stem: '在考试系统中完成 Python 操作题，下列步骤的正确顺序是？',
      items: ['运行程序，检查输出是否符合题意', '保存文件并关闭 Python 应用', '在考试系统中单击该题“开始作答”', '按题意修改或补全 .py 文件中的代码', '打开题目指定的 .py 文件'],
      answer: [2, 4, 3, 0, 1],
      explain: '操作题要在真实环境中完成：开始作答 → 打开 .py 文件 → 修改代码 → 运行检查 → 保存并关闭应用。'
    },
    {
      id: 'ex-o01', module: 'excel', type: 'order', level: '基础', topic: '分类汇总流程',
      stem: '对表格进行分类汇总，下列步骤的正确顺序是？',
      items: ['单击“数据”选项卡中的“分类汇总”', '按分类字段对数据排序', '在对话框中设置分类字段、汇总方式和汇总项', '选中数据区域内的任一单元格', '单击“确定”生成汇总'],
      answer: [3, 1, 0, 2, 4],
      explain: '先选中数据区域，按分类字段排序，再打开“分类汇总”，设置参数并确定。'
    },
    {
      id: 'ex-o02', module: 'excel', type: 'order', level: '基础', topic: '制作图表流程',
      stem: '用表格数据制作一张图表，下列步骤的正确顺序是？',
      items: ['选择图表类型并确定', '选中用于作图的数据区域', '调整图表标题、数据标签并移动到合适位置', '单击“插入”选项卡中的“图表”'],
      answer: [1, 3, 0, 2],
      explain: '先选中数据区域，再插入图表并选择类型，最后调整图表标题、数据标签和位置。'
    },
    {
      id: 'ac-o01', module: 'access', type: 'order', level: '基础', topic: '导入 Excel',
      stem: '把一个 Excel 工作表导入 Access，下列步骤的正确顺序是？',
      items: ['选择要导入的 Excel 文件，并按向导操作', '打开或新建一个 Access 数据库', '勾选“第一行包含列标题”并设置主键', '在“外部数据”中选择“新数据源 → 从文件 → Excel”', '完成导入并在数据表视图中检查记录'],
      answer: [1, 3, 0, 2, 4],
      explain: '先准备数据库，再从“外部数据”选择 Excel 文件，按向导设置标题行和主键，最后检查导入结果。'
    },
    {
      id: 'ac-o02', module: 'access', type: 'order', level: '基础', topic: '查询设计',
      stem: '在 Access 中设计一个查询，找出成绩不及格的学生姓名，正确顺序是？',
      items: ['在“成绩”字段的条件行输入条件', '单击“创建”中的“查询设计”', '添加“学生”表', '运行查询并查看结果', '把“姓名”“成绩”等所需字段添加到设计网格'],
      answer: [1, 2, 4, 0, 3],
      explain: '创建查询设计 → 添加数据源 → 添加字段 → 设置条件 → 运行查看结果。'
    },
    {
      id: 'da-o01', module: 'data', type: 'order', level: '基础', topic: '声音数字化',
      stem: '把模拟声音转换为数字音频，一般经历的过程是？',
      items: ['编码并保存为数字音频文件', '按固定时间间隔采样', '把每个样本的幅度量化为离散值并转成二进制', '将模拟声音输入采集设备'],
      answer: [3, 1, 2, 0],
      explain: '模拟声音先进入采集设备，经过采样、量化，再编码保存为数字音频。'
    },
    {
      id: 'al-o01', module: 'algo', type: 'order', level: '基础', topic: '二分查找',
      stem: '在升序序列中进行二分查找，下列步骤的正确顺序是？',
      items: ['用目标值与中间元素比较', '把查找范围缩小到可能包含目标的那一半', '在有序序列中确定当前查找范围的中间位置', '相等则查找成功；范围为空则查找失败'],
      answer: [2, 0, 1, 3],
      explain: '确定中间位置 → 与目标比较 → 根据比较结果缩小一半范围 → 重复直到找到或范围为空。'
    },
    {
      id: 'sy-o01', module: 'system', type: 'order', level: '基础', topic: '网页访问过程',
      stem: '在浏览器中访问一个网站，下列步骤的合理顺序是？',
      items: ['浏览器向 Web 服务器发送 HTTP/HTTPS 请求', '在浏览器输入网址', '浏览器解析返回的数据并显示网页', 'DNS 把域名解析为 IP 地址', 'Web 服务器处理请求并返回网页数据'],
      answer: [1, 3, 0, 4, 2],
      explain: '输入网址 → DNS 解析出 IP → 浏览器发出 HTTP/HTTPS 请求 → 服务器返回数据 → 浏览器解析显示。'
    }
  );

  /* ───────────── 判断题 ───────────── */
  q.push(
    {
      id: 'ju-01', module: 'algo', type: 'judge', level: '基础', topic: '算法特征',
      stem: '同一个问题只能有一种算法。', options: ['正确', '错误'], answer: 1,
      explain: '错误。同一个问题往往有多种算法，可以从不同角度解决，效率也可能不同。'
    },
    {
      id: 'ju-02', module: 'excel', type: 'judge', level: '基础', topic: '分类汇总',
      stem: '在电子表格中，分类汇总前通常要按分类字段排序。', options: ['正确', '错误'], answer: 0,
      explain: '正确。先排序才能把同一类记录集中起来，分类汇总的结果才准确。'
    },
    {
      id: 'ju-03', module: 'access', type: 'judge', level: '基础', topic: '主键',
      stem: 'Access 表中两条记录的主键值可以相同。', options: ['正确', '错误'], answer: 1,
      explain: '错误。主键的值必须唯一，不能重复，也不能为空，这样才能唯一标识每条记录。'
    },
    {
      id: 'ju-04', module: 'data', type: 'judge', level: '基础', topic: '信息特征',
      stem: '信息可以脱离载体独立存在。', options: ['正确', '错误'], answer: 1,
      explain: '错误。信息必须依附在文字、声音、图像等某种载体上，不能脱离载体独立存在。'
    },
    {
      id: 'ju-05', module: 'python', type: 'judge', level: '基础', topic: 'input',
      stem: '在 Python 中，`input()` 函数返回的数据类型是字符串。', options: ['正确', '错误'], answer: 0,
      explain: '正确。即使输入的是数字，`input()` 得到的也是字符串，需要 `int()` 或 `float()` 转换。'
    },
    {
      id: 'ju-06', module: 'data', type: 'judge', level: '基础', topic: '图像类型',
      stem: '矢量图放大后容易出现马赛克和锯齿。', options: ['正确', '错误'], answer: 1,
      explain: '错误。矢量图用数学公式描述图形，放大后仍然清晰；位图放大才容易出现锯齿或马赛克。'
    },
    {
      id: 'ju-07', module: 'data', type: 'judge', level: '基础', topic: '二进制',
      stem: '计算机采用二进制，是因为二进制只含 0 和 1，容易用电子元件的两种状态表示，且运算规则简单。', options: ['正确', '错误'], answer: 0,
      explain: '正确。两种稳定状态易实现、运算规则简单、可靠性较高，是采用二进制的重要原因。'
    },
    {
      id: 'ju-08', module: 'security', type: 'judge', level: '基础', topic: '防诈骗',
      stem: '钓鱼网站常通过仿冒正规网站，骗取用户的账号和密码。', options: ['正确', '错误'], answer: 0,
      explain: '正确。钓鱼网站会仿冒银行、购物、社交等页面，诱导用户输入个人信息。要核对网址并通过官方渠道访问。'
    },
    {
      id: 'ju-09', module: 'security', type: 'judge', level: '基础', topic: '数字足迹',
      stem: '删除本地浏览器的历史记录后，网络上所有与自己有关的信息都会立即彻底消失。', options: ['正确', '错误'], answer: 1,
      explain: '错误。网络内容可能已被截图、转载、缓存，本地删除并不代表所有副本都消失。'
    },
    {
      id: 'ju-10', module: 'python', type: 'judge', level: '基础', topic: '运算符',
      stem: '在 Python 中，`=` 既可以表示赋值，也可以用来判断两个值是否相等。', options: ['正确', '错误'], answer: 1,
      explain: '错误。`=` 是赋值运算符，判断相等要用 `==`。'
    },
    {
      id: 'ju-11', module: 'python', type: 'judge', level: '基础', topic: 'while 循环',
      stem: '用 `while` 循环实现计数时，通常要在循环体内更新循环变量，否则可能造成死循环。', options: ['正确', '错误'], answer: 0,
      explain: '正确。若循环条件始终为真且变量不更新，循环会一直执行。'
    },
    {
      id: 'ju-12', module: 'excel', type: 'judge', level: '基础', topic: '绝对引用',
      stem: '在电子表格公式中，`$B$2` 表示无论向哪个方向复制，始终引用 B2 单元格。', options: ['正确', '错误'], answer: 0,
      explain: '正确。`$` 锁定列标或行号，`$B$2` 同时锁定了列 B 和行 2。'
    },
    {
      id: 'ju-13', module: 'security', type: 'judge', level: '基础', topic: '防火墙',
      stem: '安装了防火墙后，电脑就绝对不会感染病毒。', options: ['正确', '错误'], answer: 1,
      explain: '错误。防火墙主要控制网络访问，不能替代杀毒软件和安全习惯；系统漏洞、未知 U 盘等也可能带来风险。'
    },
    {
      id: 'ju-14', module: 'access', type: 'judge', level: '基础', topic: 'SQL',
      stem: '在 SQL 的 `SELECT` 语句中，`COUNT(*)` 可以统计查询结果中的记录数。', options: ['正确', '错误'], answer: 0,
      explain: '正确。`COUNT(*)` 统计行数；常与 `GROUP BY` 搭配，统计每个分组的记录数。'
    }
  );

  /* ───────────── 多选题（综合题常见形式） ───────────── */
  q.push(
    {
      id: 'mu-01', module: 'python', type: 'multi', level: '基础', topic: '变量命名',
      stem: '下列 Python 变量名中，合法的有（ ）。',
      options: ['score_1', '_name', '2sum', 'for', 'my-score'], answers: [0, 1],
      explain: '变量名只能由字母、数字、下划线组成，且不能以数字开头，也不能使用关键字和减号。`for` 是关键字。'
    },
    {
      id: 'mu-02', module: 'algo', type: 'multi', level: '基础', topic: '算法特征',
      stem: '下列属于算法基本特征的有（ ）。',
      options: ['有穷性', '确定性', '可行性', '必须用 Python 实现'], answers: [0, 1, 2],
      explain: '算法具有有穷性、确定性、可行性，以及输入和输出等特征；描述算法的语言不限于 Python。'
    },
    {
      id: 'mu-03', module: 'system', type: 'multi', level: '基础', topic: '软件分类',
      stem: '下列软件中，属于应用软件的有（ ）。',
      options: ['WPS 表格', 'Access', 'Photoshop', 'Windows 11'], answers: [0, 1, 2],
      explain: 'WPS 表格、Access、Photoshop 都用于完成特定应用任务，是应用软件；Windows 11 是操作系统，属于系统软件。'
    },
    {
      id: 'mu-04', module: 'data', type: 'multi', level: '基础', topic: '数据与编码',
      stem: '下列关于数据与编码的说法，正确的有（ ）。',
      options: ['1 B = 8 bit', '1 KB = 1024 B', '表示 16 种颜色至少需要 4 位二进制数', '一个汉字在 ASCII 中占 2 个字节'], answers: [0, 1, 2],
      explain: 'ASCII 主要表示英文字符，一个英文字符占 1 字节，并不包含常用汉字；汉字的 GB2312 编码通常占 2 字节。'
    },
    {
      id: 'mu-05', module: 'security', type: 'multi', level: '基础', topic: '信息安全',
      stem: '下列做法中，有利于保护个人信息和账号安全的有（ ）。',
      options: ['不随意点击陌生链接', '不同平台使用不同的强密码，并开启两步验证', '定期备份重要资料，保留离线副本', '在公共 Wi-Fi 下登录网上银行'], answers: [0, 1, 2],
      explain: '公共 Wi-Fi 可能被监听或伪造，不宜进行网银、支付等敏感操作；其他三项都是良好的安全习惯。'
    },
    {
      id: 'mu-06', module: 'excel', type: 'multi', level: '基础', topic: '公式基础',
      stem: '下列关于电子表格公式的说法，正确的有（ ）。',
      options: ['公式一般以 = 开头', '可以用括号改变运算顺序', '$ 可用于绝对引用', '一个公式不能引用同一工作簿中其他工作表的单元格'], answers: [0, 1, 2],
      explain: '同一工作簿的其他工作表也可以在公式中引用，例如 `=Sheet2!A1`。'
    },
    {
      id: 'mu-07', module: 'system', type: 'multi', level: '基础', topic: '传感器',
      stem: '下列设备中，属于传感器（可采集环境信息）的有（ ）。',
      options: ['温度传感器', '光线传感器', '红外传感器', '打印机'], answers: [0, 1, 2],
      explain: '传感器把温度、光照、红外等物理量转换为可处理的数据；打印机是输出设备。'
    },
    {
      id: 'mu-08', module: 'python', type: 'multi', level: '基础', topic: '列表操作',
      stem: '已知 `a = [1, 2, 3]`，下列操作执行后，列表长度会增加的有（ ）。',
      options: ['a.append(4)', 'a.insert(0, 5)', 'a.extend([6])', 'a.pop()'], answers: [0, 1, 2],
      explain: '`append` 末尾加 1 个元素，`insert` 指定位置插入，`extend` 追加多个元素；`pop()` 会删除元素，长度减少。'
    },
    {
      id: 'mu-09', module: 'access', type: 'multi', level: '基础', topic: '主键',
      stem: '关于 Access 表的主键，下列说法正确的有（ ）。',
      options: ['主键的值不能重复', '主键的值不能为空', '主键可以由多个字段共同组成', '主键必须是“自动编号”类型'], answers: [0, 1, 2],
      explain: '主键必须唯一且非空，可由一个或多个字段组成，但不一定使用“自动编号”类型。'
    },
    {
      id: 'mu-10', module: 'system', type: 'multi', level: '基础', topic: '网络协议',
      stem: '下列协议与功能的对应关系，正确的有（ ）。',
      options: ['HTTP / HTTPS：浏览网页', 'FTP：传输文件', 'SMTP：发送电子邮件', 'DNS：自动分配 IP 地址'], answers: [0, 1, 2],
      explain: 'DNS 负责把域名解析为 IP 地址；自动分配 IP 地址的是 DHCP。'
    },
    {
      id: 'mu-11', module: 'security', type: 'multi', level: '基础', topic: 'AI 伦理',
      stem: '使用生成式人工智能时，符合伦理与规范的做法有（ ）。',
      options: ['对 AI 生成的内容进行事实核查', '必要时标注内容由 AI 协助生成', '不输入他人隐私信息，不用 AI 伪造他人身份', '用 AI 冒充老师发布通知'], answers: [0, 1, 2],
      explain: '使用 AI 要核实信息、尊重隐私与知识产权、遵守诚信要求；不能伪造身份或传播虚假信息。'
    },
    {
      id: 'mu-12', module: 'data', type: 'multi', level: '基础', topic: '数据与信息',
      stem: '下列关于数据与信息的说法，正确的有（ ）。',
      options: ['数据是信息的载体', '同一信息可以依附于不同载体', '信息具有时效性', '数据就是信息，二者没有区别'], answers: [0, 1, 2],
      explain: '数据是记录客观事物的符号，信息是加工后有意义的内容；同一信息可用不同载体表达。数据不等于信息。'
    }
  );
})();
