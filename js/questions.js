/* 信考通 · 原创仿真题库（上）
 * 说明：全部为原创练习，不是官方真题。答案与解析均为本站编写。
 */
(function () {
  const XXK = window.XXK;
  const q = (XXK.questions = XXK.questions || []);

  /* ───────────── Python 程序设计 · 单选 ───────────── */
  q.push(
    {
      id: 'py-s01', module: 'python', type: 'single', level: '基础', topic: '输入与数据类型',
      stem: '执行 `x = input("请输入年龄：")`，输入 18 后，变量 x 的数据类型是（ ）。',
      options: ['整数 int', '浮点数 float', '字符串 str', '布尔值 bool'], answer: 2,
      explain: '`input()` 读到的内容一律是字符串，即使输入的是数字。要参与数值计算，再用 `int()` 或 `float()` 转换。'
    },
    {
      id: 'py-s02', module: 'python', type: 'single', level: '基础', topic: '类型转换',
      stem: '运行 `a = int("12") + 3` 后，`print(a)` 的结果是（ ）。',
      options: ['123', '15', '"123"', '程序报错'], answer: 1,
      explain: '`int("12")` 把字符串转成整数 12，12 + 3 = 15。'
    },
    {
      id: 'py-s03', module: 'python', type: 'single', level: '基础', topic: '算术运算符',
      stem: '`print(7 // 2, 7 % 2)` 的输出是（ ）。',
      options: ['3 1', '3.5 1', '2 1', '3 0'], answer: 0,
      explain: '`//` 是整除，取商的整数部分；`%` 是取余。7 ÷ 2 商 3 余 1。'
    },
    {
      id: 'py-s04', module: 'python', type: 'single', level: '基础', topic: '算术运算符',
      stem: '`print(2 ** 3 + 1)` 的输出是（ ）。',
      options: ['7', '9', '16', '6'], answer: 1,
      explain: '`**` 表示乘方，先算 `2 ** 3 = 8`，再加 1 得 9。'
    },
    {
      id: 'py-s05', module: 'python', type: 'single', level: '基础', topic: 'range',
      stem: '`list(range(1, 6))` 的结果是（ ）。',
      options: ['[1, 2, 3, 4, 5]', '[1, 2, 3, 4, 5, 6]', '[1, 2, 3, 4, 6]', '[0, 1, 2, 3, 4, 5]'], answer: 0,
      explain: '`range(起点, 终点)` 包含起点、不包含终点，所以是 1 到 5。'
    },
    {
      id: 'py-s06', module: 'python', type: 'single', level: '基础', topic: 'for 循环',
      stem: '执行 `s = 0`，再运行 `for i in range(1, 6, 2):\n    s += i`，s 的值是（ ）。',
      code: 's = 0\nfor i in range(1, 6, 2):\n    s += i\nprint(s)',
      options: ['6', '9', '15', '25'], answer: 1,
      explain: '`range(1, 6, 2)` 依次产生 1、3、5，累加为 1 + 3 + 5 = 9。'
    },
    {
      id: 'py-s07', module: 'python', type: 'single', level: '基础', topic: 'while 循环',
      stem: '下面程序运行后，输出的结果是（ ）。',
      code: 'i = 1\ns = 0\nwhile i <= 4:\n    s += i\n    i += 1\nprint(s)',
      options: ['4', '6', '10', '11'], answer: 2,
      explain: '循环依次累加 1、2、3、4。`i += 1` 不能漏，否则会死循环。'
    },
    {
      id: 'py-s08', module: 'python', type: 'single', level: '基础', topic: '分支结构',
      stem: '当 `x = 75` 时，下面程序输出（ ）。',
      code: 'if x >= 90:\n    print("A")\nelif x >= 60:\n    print("合格")\nelse:\n    print("不合格")',
      options: ['A', '合格', '不合格', '什么也不输出'], answer: 1,
      explain: '75 不满足 `x >= 90`，但满足 `x >= 60`，进入 `elif` 分支。'
    },
    {
      id: 'py-s09', module: 'python', type: 'single', level: '基础', topic: '逻辑运算',
      stem: '下列 Python 表达式中，值为 `True` 的是（ ）。',
      options: ['not (3 > 5)', '"a" == "A"', '5 != 5', '4 % 2 == 1'], answer: 0,
      explain: '`3 > 5` 为假，`not` 取反后为真；字符串区分大小写；5 != 5 为假；4 % 2 为 0。'
    },
    {
      id: 'py-s10', module: 'python', type: 'single', level: '基础', topic: '字符串切片',
      stem: '`s = "Python"`，`print(s[1:4])` 的输出是（ ）。',
      options: ['Pyt', 'yth', 'ytho', 'tho'], answer: 1,
      explain: '切片包含起点下标 1、不包含终点下标 4，取到下标 1、2、3，即 `yth`。'
    },
    {
      id: 'py-s11', module: 'python', type: 'single', level: '基础', topic: '列表',
      stem: '执行 `a = [3, 5, 7]`，再执行 `a.append(9)`，`len(a)` 的值是（ ）。',
      options: ['3', '4', '5', '9'], answer: 1,
      explain: '`append()` 在列表末尾增加一个元素，列表变为 `[3, 5, 7, 9]`，长度为 4。'
    },
    {
      id: 'py-s12', module: 'python', type: 'single', level: '基础', topic: '列表索引',
      stem: '`a = [10, 20, 30, 40]`，`print(a[-1])` 的输出是（ ）。',
      options: ['10', '20', '30', '40'], answer: 3,
      explain: '负下标从末尾数，`-1` 表示最后一个元素。'
    },
    {
      id: 'py-s13', module: 'python', type: 'single', level: '基础', topic: '算术运算符',
      stem: '在 Python 中运行 `print(10 / 4)`，输出是（ ）。',
      options: ['2', '2.5', '2.0', '3'], answer: 1,
      explain: '单斜杠 `/` 是普通除法，结果保留小数；`10 // 4` 才是整除，结果为 2。'
    },
    {
      id: 'py-s14', module: 'python', type: 'single', level: '基础', topic: '逻辑运算',
      stem: '`n = 18`，执行 `if n % 2 == 0 and n % 3 == 0: print("A") else: print("B")`，输出（ ）。',
      options: ['A', 'B', 'A B', '程序报错'], answer: 0,
      explain: '18 既能被 2 整除，也能被 3 整除，两个条件都成立，所以输出 A。'
    },
    {
      id: 'py-s15', module: 'python', type: 'single', level: '基础', topic: 'for 循环',
      stem: '下面程序运行后，输出（ ）。',
      code: 'for i in range(3):\n    print(i, end="")',
      options: ['012', '123', '0 1 2', '0123'], answer: 0,
      explain: '`range(3)` 产生 0、1、2；`end=""` 让每次输出后不换行，所以连成 012。'
    },
    {
      id: 'py-s16', module: 'python', type: 'single', level: '基础', topic: '函数',
      stem: '运行下面的程序，输出（ ）。',
      code: 'def f(n):\n    return n * n + 1\nprint(f(3))',
      options: ['7', '9', '10', '16'], answer: 2,
      explain: '调用 `f(3)`，把 3 传给参数 n，返回 3 × 3 + 1 = 10。'
    },
    {
      id: 'py-s17', module: 'python', type: 'single', level: '基础', topic: '循环控制',
      stem: '下面程序运行后，输出（ ）。',
      code: 'for i in range(1, 6):\n    if i == 4:\n        break\n    print(i, end="")',
      options: ['123', '1234', '12345', '1245'], answer: 0,
      explain: '`break` 立即结束整个循环。i 为 4 时直接跳出，所以只输出 1、2、3。'
    },
    {
      id: 'py-s18', module: 'python', type: 'single', level: '基础', topic: '循环控制',
      stem: '下面程序运行后，输出（ ）。',
      code: 'for i in range(1, 6):\n    if i % 2 == 0:\n        continue\n    print(i, end="")',
      options: ['13', '135', '12345', '24'], answer: 1,
      explain: '`continue` 跳过本次循环余下的语句。偶数被跳过，只输出奇数 1、3、5。'
    },
    {
      id: 'py-s19', module: 'python', type: 'single', level: '基础', topic: '变量命名',
      stem: '下列 Python 变量名中，合法的是（ ）。',
      options: ['2score', 'my_score', 'if', 'a-b'], answer: 1,
      explain: '变量名只能由字母、数字、下划线组成，不能以数字开头，也不能使用关键字或减号。'
    },
    {
      id: 'py-s20', module: 'python', type: 'single', level: '基础', topic: '类型转换',
      stem: '`a = "3"`，`b = "4"`，执行 `print(int(a) + int(b))` 后输出（ ）。',
      options: ['7', '34', '"34"', 'TypeError'], answer: 0,
      explain: '`int(a)` 和 `int(b)` 先转成整数 3 和 4，再做加法得 7。字符串相加 `a + b` 才会得到 `"34"`。'
    }
  );

  /* ───────────── 表格处理 · 单选 ───────────── */
  q.push(
    {
      id: 'ex-s01', module: 'excel', type: 'single', level: '基础', topic: '常用函数',
      stem: '要计算 B2 到 B10 中数据的平均值，正确的公式是（ ）。',
      options: ['=SUM(B2:B10)', '=AVERAGE(B2:B10)', '=COUNT(B2:B10)', '=MAX(B2:B10)'], answer: 1,
      explain: '`AVERAGE` 求平均值，`SUM` 求和，`COUNT` 统计数值个数，`MAX` 求最大值。'
    },
    {
      id: 'ex-s02', module: 'excel', type: 'single', level: '基础', topic: '绝对引用',
      stem: '公式中要固定引用 F2 单元格，复制公式时列标、行号都不改变，应写成（ ）。',
      options: ['F2', '$F2', 'F$2', '$F$2'], answer: 3,
      explain: '$ 是绝对引用符号。`$F$2` 表示列 F、行 2 都固定，向下或向右复制都不会变化。'
    },
    {
      id: 'ex-s03', module: 'excel', type: 'single', level: '基础', topic: '排序与筛选',
      stem: '只想查看“成绩不低于 60 分”的记录，同时保留其他数据不被删除，最合适的操作是（ ）。',
      options: ['删除 60 分以下的记录', '排序', '筛选', '分类汇总'], answer: 2,
      explain: '筛选只显示满足条件的记录，原数据仍保留；排序只改变顺序，不会隐藏记录。'
    },
    {
      id: 'ex-s04', module: 'excel', type: 'single', level: '基础', topic: '分类汇总',
      stem: '在电子表格中分类汇总前，通常应先（ ）。',
      options: ['按分类字段排序', '按数值字段筛选', '插入图表', '删除重复项'], answer: 0,
      explain: '分类汇总会把相同分类的记录放在一起处理。若没有先按分类字段排序，同一类的数据可能分散，汇总结果会不准。'
    },
    {
      id: 'ex-s05', module: 'excel', type: 'single', level: '基础', topic: '图表',
      stem: '要直观展示“各类图书借阅量占借阅总量的比例”，最适合的图表是（ ）。',
      options: ['折线图', '饼图', '柱形图', '散点图'], answer: 1,
      explain: '饼图适合表示部分与整体的比例关系；折线图适合看趋势；柱形图适合比较各类别数值的多少。'
    },
    {
      id: 'ex-s06', module: 'excel', type: 'single', level: '基础', topic: '公式基础',
      stem: '在 Excel 或 WPS 表格中，公式必须以（ ）开头。',
      options: ['#', '=', '+', '*'], answer: 1,
      explain: '公式以等号 `=` 开头，例如 `=A1+B1`。加号不是输入公式的通用开头标志。'
    },
    {
      id: 'ex-s07', module: 'excel', type: 'single', level: '基础', topic: '条件计数',
      stem: '统计 C2:C50 中内容为“一班”的单元格个数，正确的公式是（ ）。',
      options: ['=COUNT(C2:C50)', '=COUNTIF(C2:C50,"一班")', '=SUMIF(C2:C50,"一班")', '=IF(C2:C50="一班")'], answer: 1,
      explain: '`COUNTIF(区域, 条件)` 按条件计数；`COUNT` 只统计数值个数，`SUMIF` 是按条件求和。'
    },
    {
      id: 'ex-s08', module: 'excel', type: 'single', level: '基础', topic: '条件函数',
      stem: 'D2 是成绩，要在 E2 中显示“合格”或“不合格”，正确的公式是（ ）。',
      options: ['=IF(D2>=60,"合格","不合格")', '=IF(D2>=60;合格;不合格)', '=SUM(D2>=60,"合格","不合格")', '=COUNTIF(D2>=60,"合格","不合格")'], answer: 0,
      explain: '`IF(条件, 成立时的值, 不成立时的值)`。文本值要放在英文双引号中，各参数用英文逗号分隔。'
    },
    {
      id: 'ex-s09', module: 'excel', type: 'single', level: '基础', topic: '排名函数',
      stem: '`=RANK(E2,$E$2:$E$21,0)` 中最后一个参数 0 表示（ ）。',
      options: ['按升序排名', '按降序排名', '只统计数值', '忽略空白单元格'], answer: 1,
      explain: '`RANK` 的第 3 个参数为 0 或省略时按降序（从大到小）排名；非 0 时按升序排名。'
    },
    {
      id: 'ex-s10', module: 'excel', type: 'single', level: '基础', topic: '单元格地址',
      stem: '第 5 行、第 C 列交叉处的单元格地址是（ ）。',
      options: ['5C', 'C5', 'C$5', '$C5'], answer: 1,
      explain: '单元格地址由“列标 + 行号”组成，列在前、行在后，所以是 C5。'
    },
    {
      id: 'ex-s11', module: 'excel', type: 'single', level: '基础', topic: '函数',
      stem: '要统计 A2:A30 中非空单元格的个数（包括文本和数字），应使用（ ）。',
      options: ['COUNT(A2:A30)', 'COUNTA(A2:A30)', 'SUM(A2:A30)', 'AVERAGE(A2:A30)'], answer: 1,
      explain: '`COUNT` 只统计数值单元格；`COUNTA` 统计非空单元格，文本也会计算在内。'
    },
    {
      id: 'ex-s12', module: 'excel', type: 'single', level: '基础', topic: '常见错误',
      stem: '公式 `=B2/C2` 返回 `#DIV/0!`，最可能的原因是（ ）。',
      options: ['B2 是文本', 'C2 为 0 或空白', '公式缺少括号', '没有设置边框'], answer: 1,
      explain: '`#DIV/0!` 表示除数为 0。C2 为 0 或空白时都会出现这个错误。'
    },
    {
      id: 'ex-s13', module: 'excel', type: 'single', level: '基础', topic: '单元格操作',
      stem: '关于“删除单元格”和“清除内容”，下列说法正确的是（ ）。',
      options: ['两者完全相同', '清除内容只去掉数据，不移动单元格；删除会移除单元格并移动相邻单元格', '删除只去掉格式，清除会移动单元格', '两者都会删除整张工作表'], answer: 1,
      explain: '清除内容只处理单元格里的内容或格式；删除单元格会连同位置一起移除，并让相邻单元格按设置移动。'
    },
    {
      id: 'ex-s14', module: 'excel', type: 'single', level: '基础', topic: '格式设置',
      stem: '要让较长的文字在一个单元格内分成多行完整显示，应设置（ ）。',
      options: ['自动换行', '合并后居中', '文字方向', '增加缩进量'], answer: 0,
      explain: '“自动换行”会根据列宽把文字折成多行；合并单元格只是把多个单元格并成一个。'
    },
    {
      id: 'ex-s15', module: 'excel', type: 'single', level: '进阶', topic: '公式复制',
      stem: 'C2 中的公式为 `=A2*B2`，把 C2 向下填充到 C3 后，C3 中的公式是（ ）。',
      options: ['=A2*B2', '=A3*B3', '=$A$2*$B$2', '=A3*B2'], answer: 1,
      explain: '相对引用会随位置变化。公式从第 2 行复制到第 3 行，行号都加 1，得到 `=A3*B3`。'
    }
  );

  /* ───────────── Access 数据库 · 单选 ───────────── */
  q.push(
    {
      id: 'ac-s01', module: 'access', type: 'single', level: '基础', topic: '数据库基础',
      stem: 'Access 属于（ ）。',
      options: ['操作系统', '数据库管理系统', '电子表格软件', '网页浏览器'], answer: 1,
      explain: 'Access 是关系型数据库管理系统（DBMS），用来组织、存储、查询和管理数据。'
    },
    {
      id: 'ac-s02', module: 'access', type: 'single', level: '基础', topic: '表与记录',
      stem: 'Access 数据表中的一行、一列分别称为（ ）。',
      options: ['一条记录、一个字段', '一个字段、一条记录', '一条记录、一张表', '一个查询、一个字段'], answer: 0,
      explain: '数据表由行和列组成：一行是一条记录，一列是一个字段。'
    },
    {
      id: 'ac-s03', module: 'access', type: 'single', level: '基础', topic: '主键',
      stem: '关于主键，下列说法正确的是（ ）。',
      options: ['主键的值可以重复', '主键用来唯一标识表中的每条记录', '主键只能是一个数字字段', '一个表必须有多个主键'], answer: 1,
      explain: '主键（主关键字）的值不能重复、不能为空，用来唯一标识记录。它不一定是数字，也可以由多个字段共同组成。'
    },
    {
      id: 'ac-s04', module: 'access', type: 'single', level: '基础', topic: '字段类型',
      stem: '存储学生的身份证号（18 位，末位可能是 X，且开头可能有 0），最合适的数据类型是（ ）。',
      options: ['数字', '短文本', '货币', '自动编号'], answer: 1,
      explain: '身份证号是编码，不参与算术运算，还可能有前导 0 和字母 X，用“短文本”最合适。'
    },
    {
      id: 'ac-s05', module: 'access', type: 'single', level: '基础', topic: '字段类型',
      stem: 'Access 中，能够自动生成不重复编号的数据类型是（ ）。',
      options: ['自动编号', '短文本', '是/否', '日期/时间'], answer: 0,
      explain: '“自动编号”由系统自动生成唯一编号，每增加一条记录会自动递增，常用来当主键。'
    },
    {
      id: 'ac-s06', module: 'access', type: 'single', level: '基础', topic: '对象',
      stem: 'Access 中，用于按照条件从表中提取数据、不改变原表数据的对象是（ ）。',
      options: ['表', '查询', '窗体', '报表'], answer: 1,
      explain: '查询可以从一个或多个表中按条件检索数据。表用来存数据，窗体用于交互，报表用于打印输出。'
    },
    {
      id: 'ac-s07', module: 'access', type: 'single', level: '基础', topic: 'SQL',
      stem: '要从“学生”表中查询成绩不低于 90 分的所有记录，正确的 SQL 语句是（ ）。',
      options: ['SELECT * FROM 学生 WHERE 成绩 >= 90', 'SELECT * FROM 学生 ORDER BY 成绩 >= 90', 'SELECT 成绩 FROM 学生 WHERE 90', 'DELETE * FROM 学生 WHERE 成绩 >= 90'], answer: 0,
      explain: '`SELECT *` 表示所有字段，`FROM 学生` 指定表，`WHERE 成绩 >= 90` 设定筛选条件。'
    },
    {
      id: 'ac-s08', module: 'access', type: 'single', level: '基础', topic: 'SQL',
      stem: '要把“学生”表的查询结果按“总分”从高到低排列，应在 SQL 中使用（ ）。',
      options: ['WHERE 总分 ASC', 'ORDER BY 总分 DESC', 'GROUP BY 总分', 'ORDER BY 总分 ASC'], answer: 1,
      explain: '`ORDER BY 字段 DESC` 表示按该字段降序排列；ASC 是升序。'
    },
    {
      id: 'ac-s09', module: 'access', type: 'single', level: '进阶', topic: 'SQL',
      stem: '要统计“学生”表中每个班级的人数，正确的 SQL 语句是（ ）。',
      options: ['SELECT 班级, COUNT(*) FROM 学生 ORDER BY 班级', 'SELECT 班级, COUNT(*) FROM 学生 GROUP BY 班级', 'SELECT 班级, SUM(*) FROM 学生 GROUP BY 班级', 'SELECT COUNT(班级) FROM 学生 WHERE 班级'], answer: 1,
      explain: '按班级分组用 `GROUP BY 班级`，`COUNT(*)` 统计每组记录数。'
    },
    {
      id: 'ac-s10', module: 'access', type: 'single', level: '基础', topic: '视图',
      stem: '要修改数据表中字段的名称、数据类型或设置主键，应使用（ ）。',
      options: ['数据表视图', '设计视图', '打印预览', '筛选窗口'], answer: 1,
      explain: '“设计视图”用来设计表结构；“数据表视图”主要用来查看和编辑记录。'
    },
    {
      id: 'ac-s11', module: 'access', type: 'single', level: '基础', topic: '导入数据',
      stem: '把 Excel 工作表导入 Access 时，若 Excel 第一行是字段名，应在导入向导中（ ）。',
      options: ['勾选“第一行包含列标题”', '把第一行也作为一条记录', '删除第一行', '不设置主键'], answer: 0,
      explain: '勾选“第一行包含列标题”后，第一行会成为表的字段名，不会当作普通数据记录。'
    },
    {
      id: 'ac-s12', module: 'access', type: 'single', level: '基础', topic: '表关系',
      stem: '一个班级有多名学生，每名学生只属于一个班级，班级与学生之间是（ ）关系。',
      options: ['一对一', '一对多', '多对多', '没有关系'], answer: 1,
      explain: '“班级”一方的一个记录，对应“学生”方的多条记录，称为一对多关系。'
    },
    {
      id: 'ac-s13', module: 'access', type: 'single', level: '基础', topic: '文件类型',
      stem: 'Access 数据库文件的常见扩展名是（ ）。',
      options: ['.xlsx', '.accdb', '.py', '.docx'], answer: 1,
      explain: 'Access 数据库文件通常以 `.accdb`（或旧版 `.mdb`）为扩展名；`.xlsx` 是 Excel 工作簿。'
    },
    {
      id: 'ac-s14', module: 'access', type: 'single', level: '基础', topic: '记录操作',
      stem: '在 Access 中要彻底删除某一条学生记录，正确做法是（ ）。',
      options: ['在设计视图中删除“姓名”字段', '在数据表视图中选中该记录并删除记录', '清除“姓名”单元格的内容', '对该记录设置筛选'], answer: 1,
      explain: '删除记录在“数据表视图”中选中整行后删除；在设计视图中删除字段会删掉整列结构。'
    },
    {
      id: 'ac-s15', module: 'access', type: 'single', level: '进阶', topic: '汇总查询',
      stem: '要计算“学生”表中每个班的平均成绩，最适合使用的查询类型是（ ）。',
      options: ['选择查询（使用总计功能）', '参数查询', '交叉表查询', '更新查询'], answer: 0,
      explain: '先按“班级”分组，再对“成绩”使用“平均值”汇总，可通过选择查询的“总计”行完成。'
    }
  );

  /* ───────────── 数据与编码 · 单选 ───────────── */
  q.push(
    {
      id: 'da-s01', module: 'data', type: 'single', level: '基础', topic: '信息特征',
      stem: '“同一份学习资料既可以被多名同学阅读，也可以通过文字、音频等不同形式传播。”这主要说明信息具有（ ）。',
      options: ['载体依附性、共享性', '时效性、独占性', '可加工性、唯一性', '真伪性、封闭性'], answer: 0,
      explain: '信息要依附在文字、声音等载体上；同一信息可被多方同时使用而不会消耗，体现共享性。'
    },
    {
      id: 'da-s02', module: 'data', type: 'single', level: '基础', topic: '二进制',
      stem: '二进制数 `(1011)₂` 转换成十进制数是（ ）。',
      options: ['9', '11', '13', '15'], answer: 1,
      explain: '从右往左各位权值是 1、2、4、8。1×8 + 0×4 + 1×2 + 1×1 = 11。'
    },
    {
      id: 'da-s03', module: 'data', type: 'single', level: '基础', topic: '二进制',
      stem: '十进制数 25 转换成二进制数是（ ）。',
      options: ['10011', '11001', '10101', '11011'], answer: 1,
      explain: '25 = 16 + 8 + 1，对应 5 个二进制位为 `11001`。'
    },
    {
      id: 'da-s04', module: 'data', type: 'single', level: '基础', topic: '进制转换',
      stem: '二进制数 `11111111` 用十六进制表示是（ ）。',
      options: ['EE', 'FF', 'F0', '100'], answer: 1,
      explain: '每 4 位二进制数对应 1 位十六进制数：1111 对应 F，所以是 `FF`，等于十进制 255。'
    },
    {
      id: 'da-s05', module: 'data', type: 'single', level: '基础', topic: '数据单位',
      stem: '下列换算关系中，正确的是（ ）。',
      options: ['1 KB = 1000 B', '1 MB = 1024 KB', '1 B = 10 bit', '1 GB = 1000 MB'], answer: 1,
      explain: '计算机中 1 B = 8 bit，1 KB = 1024 B，1 MB = 1024 KB，1 GB = 1024 MB。'
    },
    {
      id: 'da-s06', module: 'data', type: 'single', level: '进阶', topic: '图像容量',
      stem: '一张未压缩的位图，分辨率为 1024×768，颜色深度为 24 位，其存储容量约为（ ）。',
      options: ['0.75 MB', '1.5 MB', '2.25 MB', '6 MB'], answer: 2,
      explain: '容量 = 1024×768×24÷8 字节 = 2 359 296 B ≈ 2.25 MB（1024×1024 B）。'
    },
    {
      id: 'da-s07', module: 'data', type: 'single', level: '基础', topic: '图像颜色',
      stem: '要表示 16 种不同的颜色，每个像素至少需要（ ）位二进制数。',
      options: ['2', '4', '8', '16'], answer: 1,
      explain: 'n 位二进制数可以表示 2ⁿ 种状态。2⁴ = 16，所以至少需要 4 位。'
    },
    {
      id: 'da-s08', module: 'data', type: 'single', level: '基础', topic: '图像类型',
      stem: '将一幅矢量图放大 5 倍后，其显示效果通常是（ ）。',
      options: ['变得明显模糊', '出现马赛克', '仍然清晰、不失真', '颜色数量减少'], answer: 2,
      explain: '矢量图用数学公式描述图形，放大时重新计算显示，不会像位图那样出现锯齿或马赛克。'
    },
    {
      id: 'da-s09', module: 'data', type: 'single', level: '基础', topic: '图像格式',
      stem: '下列常见图像格式中，通常采用有损压缩的是（ ）。',
      options: ['JPEG', 'PNG', 'BMP', 'GIF'], answer: 0,
      explain: 'JPEG 通常采用有损压缩，适合照片；PNG、BMP、GIF 一般是无损或未压缩表示。'
    },
    {
      id: 'da-s10', module: 'data', type: 'single', level: '基础', topic: '声音数字化',
      stem: '将模拟声音数字化时，采样频率越高、量化位数越大，通常意味着（ ）。',
      options: ['音质越差、文件越小', '音质越好、文件越大', '音质不变、文件越小', '音质越好、文件越小'], answer: 1,
      explain: '采样频率越高，单位时间采集的样本越多；量化位数越大，每个样本能表示得越精细。两者都会让数据量增大，声音还原更接近原始信号。'
    },
    {
      id: 'da-s11', module: 'data', type: 'single', level: '基础', topic: '字符编码',
      stem: '用 GB2312 编码存储两个汉字“中国”，在没有压缩的情况下占用的字节数是（ ）。',
      options: ['1', '2', '4', '8'], answer: 2,
      explain: '在 GB2312 中，一个汉字占 2 个字节，两个汉字占 4 个字节。ASCII 中一个英文字符占 1 个字节。'
    },
    {
      id: 'da-s12', module: 'data', type: 'single', level: '基础', topic: '字符编码',
      stem: 'Unicode 字符集的主要作用是（ ）。',
      options: ['为全世界不同文字提供统一编码', '只给中文编码', '把所有图片压缩', '计算网络传输速度'], answer: 0,
      explain: 'Unicode 为世界上绝大多数文字和符号分配统一码位，便于跨语言、跨平台交换文本。'
    },
    {
      id: 'da-s13', module: 'data', type: 'single', level: '基础', topic: '大数据',
      stem: '下列不属于大数据主要特征的是（ ）。',
      options: ['数据规模大', '数据类型多样', '处理速度快', '数据完全精确、不含噪声'], answer: 3,
      explain: '大数据通常具有规模大、类型多、速度快、价值密度低等特征，原始数据中往往含有噪声，并非完全精确。'
    },
    {
      id: 'da-s14', module: 'data', type: 'single', level: '基础', topic: '数据与信息',
      stem: '下列关于数据与信息的说法，正确的是（ ）。',
      options: ['数据是信息的载体，信息是数据经过加工后有意义的结果', '数据就是信息，两者没有区别', '信息不能依附在数据上', '数据只能由数字组成'], answer: 0,
      explain: '数据是记录客观事物的符号，可以是数字、文字、图像等；信息是加工后对人有意义的内容。'
    },
    {
      id: 'da-s15', module: 'data', type: 'single', level: '基础', topic: '二进制',
      stem: '计算机内部普遍采用二进制，主要原因不包括（ ）。',
      options: ['二进制只有 0 和 1，易于用电子元件的两种状态表示', '二进制运算规则简单', '二进制可靠性较高', '人类日常生活中最习惯用二进制计数'], answer: 3,
      explain: '二进制适合电子电路实现：两种稳定状态、规则简单、抗干扰能力较强。人类日常习惯使用十进制，不是采用二进制的原因。'
    },
    {
      id: 'da-s16', module: 'data', type: 'single', level: '基础', topic: '数字化',
      stem: '把纸质书页上的文字变成可以编辑的电子文本，通常使用（ ）。',
      options: ['OCR 文字识别', 'DNS 解析', '数据压缩', '路由选择'], answer: 0,
      explain: 'OCR（光学字符识别）可以从图片中识别字符，把图像文字转换成可编辑文本。'
    }
  );

  /* ───────────── 信息系统与网络 · 单选 ───────────── */
  q.push(
    {
      id: 'sy-s01', module: 'system', type: 'single', level: '基础', topic: '计算机组成',
      stem: '计算机中负责进行运算并控制各部件协调工作的核心部件是（ ）。',
      options: ['存储器', '中央处理器 CPU', '输入设备', '输出设备'], answer: 1,
      explain: 'CPU 由运算器和控制器组成，是计算机的核心部件。'
    },
    {
      id: 'sy-s02', module: 'system', type: 'single', level: '基础', topic: '存储器',
      stem: '关于 RAM（随机存取存储器），下列说法正确的是（ ）。',
      options: ['断电后其中信息会丢失', '断电后信息仍能长期保存', '只能读取、不能写入', '就是硬盘的一部分'], answer: 0,
      explain: 'RAM 是易失性存储器，断电后内容消失；硬盘、U 盘等属于外存，断电后数据仍能保存。'
    },
    {
      id: 'sy-s03', module: 'system', type: 'single', level: '基础', topic: '软件分类',
      stem: '下列软件中，属于系统软件的是（ ）。',
      options: ['WPS 文字', 'Photoshop', 'Windows 11', 'Access'], answer: 2,
      explain: 'Windows 11 是操作系统，属于系统软件；WPS、Photoshop、Access 都是应用软件。'
    },
    {
      id: 'sy-s04', module: 'system', type: 'single', level: '基础', topic: '输入输出设备',
      stem: '下列设备中，属于输入设备的是（ ）。',
      options: ['打印机', '显示器', '扫描仪', '音箱'], answer: 2,
      explain: '扫描仪把外部信息送入计算机，属于输入设备；打印机、显示器、音箱是输出设备。'
    },
    {
      id: 'sy-s05', module: 'system', type: 'single', level: '基础', topic: '操作系统',
      stem: '操作系统的主要功能是（ ）。',
      options: ['只负责文字排版', '管理计算机的软硬件资源，并为用户提供操作界面', '只用于上网', '只负责杀毒'], answer: 1,
      explain: '操作系统负责处理机、存储、设备和文件等资源的管理，是用户与计算机硬件之间的接口。'
    },
    {
      id: 'sy-s06', module: 'system', type: 'single', level: '基础', topic: '网络协议',
      stem: '在浏览器地址栏输入网址浏览网页时，浏览器与 Web 服务器之间主要使用的应用层协议是（ ）。',
      options: ['HTTP / HTTPS', 'SMTP', 'FTP', 'DNS'], answer: 0,
      explain: 'HTTP、HTTPS 用于传输网页内容；SMTP 用于发送邮件，FTP 用于文件传输，DNS 用于域名解析。'
    },
    {
      id: 'sy-s07', module: 'system', type: 'single', level: '基础', topic: 'DNS',
      stem: '把域名 `www.example.cn` 解析成 IP 地址，依靠的是（ ）。',
      options: ['DNS 服务器', 'DHCP 服务器', '邮件服务器', '打印服务器'], answer: 0,
      explain: 'DNS（域名系统）负责把便于记忆的域名转换成网络能够识别的 IP 地址。'
    },
    {
      id: 'sy-s08', module: 'system', type: 'single', level: '基础', topic: 'DHCP',
      stem: '手机接入家庭 Wi-Fi 后自动获得 IP 地址，通常依靠（ ）协议完成。',
      options: ['DNS', 'DHCP', 'SMTP', 'HTTP'], answer: 1,
      explain: 'DHCP 可自动为接入网络的设备分配 IP 地址、子网掩码、网关等配置信息。'
    },
    {
      id: 'sy-s09', module: 'system', type: 'single', level: '基础', topic: 'IP 地址',
      stem: '下列 IP 地址中，属于私有地址的是（ ）。',
      options: ['8.8.8.8', '192.168.1.10', '202.102.1.1', '172.32.0.1'], answer: 1,
      explain: '常见私有 IPv4 地址段有：10.0.0.0–10.255.255.255、172.16.0.0–172.31.255.255、192.168.0.0–192.168.255.255。'
    },
    {
      id: 'sy-s10', module: 'system', type: 'single', level: '基础', topic: '网络设备',
      stem: '家庭中多台设备共享一条宽带并连接外网，主要使用的网络设备是（ ）。',
      options: ['路由器', '打印机', '扬声器', '扫描仪'], answer: 0,
      explain: '路由器可连接不同网络，实现内外网之间的数据转发，并常带有 DHCP、Wi-Fi 等功能。交换机主要用于局域网内部连接。'
    },
    {
      id: 'sy-s11', module: 'system', type: 'single', level: '基础', topic: '网络分类',
      stem: '某中学把校园内多栋教学楼、图书馆和机房的计算机连接起来，这个网络属于（ ）。',
      options: ['局域网 LAN', '广域网 WAN', '城域网 MAN', '个人区域网 PAN'], answer: 0,
      explain: '局域网通常覆盖一座建筑或一个校园，范围较小；广域网跨城市、国家；城域网覆盖一座城市。'
    },
    {
      id: 'sy-s12', module: 'system', type: 'single', level: '基础', topic: '网络协议',
      stem: '发送电子邮件时，通常使用的应用层协议是（ ）。',
      options: ['SMTP', 'FTP', 'HTTP', 'DNS'], answer: 0,
      explain: 'SMTP 负责发送邮件；接收邮件常用 POP3 或 IMAP；FTP 用于文件传输，HTTP 用于网页。'
    },
    {
      id: 'sy-s13', module: 'system', type: 'single', level: '基础', topic: '物联网',
      stem: '智慧路灯能根据环境明暗自动开关，主要使用的传感器是（ ）。',
      options: ['温度传感器', '光线传感器', '声音传感器', '加速度传感器'], answer: 1,
      explain: '光线传感器可以检测环境光照强度，作为路灯自动开关的依据。'
    },
    {
      id: 'sy-s14', module: 'system', type: 'single', level: '基础', topic: '人工智能',
      stem: '下列应用中，主要体现人工智能技术的是（ ）。',
      options: ['用 U 盘复制文件', '用语音助手识别口令并执行操作', '用计算器做加法', '用记事本输入纯文本'], answer: 1,
      explain: '语音识别、自然语言理解属于人工智能的典型应用；复制文件、普通计算、文本输入不属于 AI。'
    },
    {
      id: 'sy-s15', module: 'system', type: 'single', level: '基础', topic: '新技术',
      stem: '具有“去中心化、分布式账本、数据难以篡改”特点的新一代信息技术是（ ）。',
      options: ['物联网', '区块链', '虚拟现实', '三维打印'], answer: 1,
      explain: '区块链把数据分布在多个节点上，通过密码学和共识机制保证数据难以篡改，不依赖单一中心。'
    },
    {
      id: 'sy-s16', module: 'system', type: 'single', level: '基础', topic: '信息系统',
      stem: '学校的教务管理系统中，“学生姓名、课程成绩、选课记录”等属于信息系统的（ ）。',
      options: ['硬件', '软件', '数据', '用户'], answer: 2,
      explain: '信息系统由硬件、软件、数据、用户、网络和规章制度等组成。姓名、成绩等是系统处理的对象——数据。'
    },
    {
      id: 'sy-s17', module: 'system', type: 'single', level: '进阶', topic: '数据传输',
      stem: '某宽带套餐标称下行速率为 100 Mbps，理论上下载速度最大约为（ ）。',
      options: ['100 MB/s', '12.5 MB/s', '800 MB/s', '1 MB/s'], answer: 1,
      explain: '1 B = 8 bit，所以 100 Mbps ÷ 8 = 12.5 MB/s。实际速度还会受网络环境等影响。'
    },
    {
      id: 'sy-s18', module: 'system', type: 'single', level: '基础', topic: '云计算',
      stem: '用户不需要购买大量本地服务器，而是通过网络按需使用云端的计算、存储资源，这种服务模式属于（ ）。',
      options: ['云计算', '单机计算', '人工计算', '离线存储'], answer: 0,
      explain: '云计算通过网络把计算、存储等资源以服务的方式提供给用户，具有按需使用、弹性扩展等特点。'
    }
  );

  /* ───────────── 算法与程序 · 单选 ───────────── */
  q.push(
    {
      id: 'al-s01', module: 'algo', type: 'single', level: '基础', topic: '算法特征',
      stem: '一个算法必须在有限个步骤之后结束，这体现了算法的（ ）。',
      options: ['有穷性', '可行性', '确定性', '输入性'], answer: 0,
      explain: '有穷性：算法必须在执行有限步后结束；确定性：每一步含义明确；可行性：每一步都能有效执行。'
    },
    {
      id: 'al-s02', module: 'algo', type: 'single', level: '基础', topic: '流程图',
      stem: '在流程图中，表示条件判断的图形符号是（ ）。',
      options: ['矩形', '菱形', '平行四边形', '椭圆形'], answer: 1,
      explain: '菱形表示判断，有一个入口、两个出口（成立/不成立）；矩形表示处理，平行四边形表示输入输出，椭圆/圆角矩形表示起止。'
    },
    {
      id: 'al-s03', module: 'algo', type: 'single', level: '基础', topic: '流程图',
      stem: '在流程图中，用来表示“输入数据”或“输出结果”的图形符号是（ ）。',
      options: ['矩形', '菱形', '平行四边形', '圆形'], answer: 2,
      explain: '平行四边形表示输入/输出；矩形表示处理步骤；菱形表示判断；起止框常为圆角矩形或椭圆形。'
    },
    {
      id: 'al-s04', module: 'algo', type: 'single', level: '基础', topic: '算法特征',
      stem: '关于算法，下列说法正确的是（ ）。',
      options: ['同一个问题只能有一种算法', '算法只能用 Python 描述', '算法可以有多种描述方式，如自然语言、流程图、伪代码', '算法不需要输出结果'], answer: 2,
      explain: '同一个问题可以有不同的算法；算法可以用自然语言、流程图、伪代码或程序来描述，不必局限于 Python。'
    },
    {
      id: 'al-s05', module: 'algo', type: 'single', level: '基础', topic: '枚举算法',
      stem: '“把 100 以内所有能被 3 整除的整数逐个检查一遍”采用的算法思想主要是（ ）。',
      options: ['枚举', '二分查找', '递归', '分治'], answer: 0,
      explain: '枚举（穷举）把所有可能情况逐一列出并检验，适合解空间较小、条件明确的问题。'
    },
    {
      id: 'al-s06', module: 'algo', type: 'single', level: '基础', topic: '二分查找',
      stem: '对一个数据序列使用二分查找，通常要求该序列（ ）。',
      options: ['必须全部是字符串', '必须已经按关键字有序', '不能有重复元素', '长度必须是偶数'], answer: 1,
      explain: '二分查找每次把查找范围缩小一半，前提是数据已经有序（升序或降序）。'
    },
    {
      id: 'al-s07', module: 'algo', type: 'single', level: '进阶', topic: '二分查找',
      stem: '在 1000 个已按升序排列的数据中做二分查找，最多需要比较约（ ）次。',
      options: ['10', '100', '500', '1000'], answer: 0,
      explain: '每次比较把范围减半。2¹⁰ = 1024 ≥ 1000，所以最多约 10 次，远少于顺序查找。'
    },
    {
      id: 'al-s08', module: 'algo', type: 'single', level: '基础', topic: '递归',
      stem: '用递归计算 n 的阶乘，`f(n) = n * f(n - 1)`。为避免无限递归，递归函数必须有（ ）。',
      options: ['循环体', '结束条件（递归出口）', '输入函数', '列表'], answer: 1,
      explain: '递归必须在某个条件下停止调用自身，并逐层返回结果。例如 f(1) 直接返回 1。'
    },
    {
      id: 'al-s09', module: 'algo', type: 'single', level: '基础', topic: '排序',
      stem: '冒泡排序的一轮比较结束后，通常可以把当前范围内的（ ）放到最终位置。',
      options: ['最小值', '最大值', '中位数', '第一个数'], answer: 1,
      explain: '常见的升序冒泡排序从左到右比较相邻元素并交换，每一轮会把当前范围内的最大值“冒”到末尾。'
    },
    {
      id: 'al-s10', module: 'algo', type: 'single', level: '基础', topic: '循环结构',
      stem: '下列关于 `while` 循环和 `for` 循环的说法，正确的是（ ）。',
      options: ['while 循环的循环体至少执行一次', 'for 循环不能用于遍历列表', 'while 循环可能一次也不执行，也可能因条件一直成立而死循环', 'while 循环不需要条件'], answer: 2,
      explain: '`while` 先判断条件，条件一开始为假就不执行；循环体内要保证条件能变为假，否则会死循环。`for` 也可遍历列表。'
    },
    {
      id: 'al-s11', module: 'algo', type: 'single', level: '基础', topic: '算法步骤',
      stem: '用计算机解决问题的一般过程，合理顺序是（ ）。',
      options: ['编写程序 → 分析问题 → 调试运行', '分析问题 → 设计算法 → 编写程序 → 调试运行', '设计算法 → 分析问题 → 调试运行 → 编写程序', '调试运行 → 设计算法 → 分析问题 → 编写程序'], answer: 1,
      explain: '先明确问题和输入输出，再设计解决问题的步骤，然后编码实现，最后调试与检验。'
    },
    {
      id: 'al-s12', module: 'algo', type: 'single', level: '基础', topic: '顺序查找',
      stem: '在n个元素的无序序列中查找某个值，顺序查找在最坏情况下需要比较（ ）次。',
      options: ['1', 'log₂n', 'n', 'n²'], answer: 2,
      explain: '顺序查找从第一个元素开始逐个比较，最坏要查到最后一个才找到或确认不存在，需比较 n 次。'
    }
  );

  /* ───────────── 安全与信息素养 · 单选 ───────────── */
  q.push(
    {
      id: 'se-s01', module: 'security', type: 'single', level: '基础', topic: '密码安全',
      stem: '下列密码中，相对最安全的是（ ）。',
      options: ['123456', 'abcdef', '20272027', 'Xk7!m2#Qp9'], answer: 3,
      explain: '较安全的密码应足够长，并混合大小写字母、数字和符号，不使用常见词或规律数字。'
    },
    {
      id: 'se-s02', module: 'security', type: 'single', level: '基础', topic: '防诈骗',
      stem: '收到陌生短信，称“你的账号异常，点击链接立即验证”，正确做法是（ ）。',
      options: ['立即点击链接并输入密码', '把短信转发给同学', '不点击链接，通过官方 App 或客服电话核实', '回复短信询问对方身份'], answer: 2,
      explain: '这是典型的钓鱼短信。不要点击未知链接，更不要填写账号、密码和验证码；应通过官方渠道核实。'
    },
    {
      id: 'se-s03', module: 'security', type: 'single', level: '基础', topic: '计算机病毒',
      stem: '计算机病毒是一段具有破坏性的程序代码，其最本质的特征是（ ）。',
      options: ['传染性', '只能破坏硬件', '必须通过 U 盘传播', '肉眼可见'], answer: 0,
      explain: '计算机病毒具有传染性、破坏性、潜伏性、隐蔽性和可触发等特征，其中传染性是最本质的特征。'
    },
    {
      id: 'se-s04', module: 'security', type: 'single', level: '基础', topic: '恶意软件',
      stem: '伪装成正常软件，诱骗用户安装后窃取账号或远程控制电脑的恶意程序是（ ）。',
      options: ['木马程序', '杀毒软件', '操作系统', '数据库'], answer: 0,
      explain: '木马通常伪装成正常程序，隐蔽地窃取信息或给攻击者留下控制通道；不要下载来源不明的软件。'
    },
    {
      id: 'se-s05', module: 'security', type: 'single', level: '基础', topic: '恶意软件',
      stem: '加密用户文件，并要求支付赎金才能恢复的恶意软件是（ ）。',
      options: ['勒索软件', '浏览器', '防火墙', '输入法'], answer: 0,
      explain: '勒索软件常通过钓鱼邮件或漏洞传播，加密文件后勒索赎金。重要数据应提前做好离线备份。'
    },
    {
      id: 'se-s06', module: 'security', type: 'single', level: '基础', topic: '网络安全',
      stem: '防火墙的主要作用是（ ）。',
      options: ['提高显示器亮度', '按照规则监控和过滤网络流量，控制进出网络的访问', '把图片转成文字', '为文档排版'], answer: 1,
      explain: '防火墙部署在网络边界，根据安全规则允许或阻断连接。它不是万能的，仍需及时更新系统和杀毒软件。'
    },
    {
      id: 'se-s07', module: 'security', type: 'single', level: '基础', topic: '身份认证',
      stem: '为重要账号增加安全性，下列做法最有效的是（ ）。',
      options: ['所有网站都用同一个密码', '开启两步验证，并设置不同的强密码', '把密码写在桌面便利贴上', '把验证码告诉自称客服的人'], answer: 1,
      explain: '不同平台使用不同强密码，可避免“撞库”；两步验证在密码之外再增加一层验证，更安全。'
    },
    {
      id: 'se-s08', module: 'security', type: 'single', level: '基础', topic: '个人信息保护',
      stem: '下列做法中，有利于保护个人信息的是（ ）。',
      options: ['在公开群聊里发送身份证照片', '在陌生网站随意填写手机号和验证码', '仅向正规平台提供必要信息，并检查隐私设置', '把家庭住址设为公开个性签名'], answer: 2,
      explain: '遵循“最小必要”原则：不向无关人员或不可信平台提供个人信息，注意平台的隐私和授权设置。'
    },
    {
      id: 'se-s09', module: 'security', type: 'single', level: '基础', topic: '知识产权',
      stem: '关于使用网络上的图片、音乐和软件，下列说法正确的是（ ）。',
      options: ['网上能找到就可以随意商用', '只要删除作者署名就不算侵权', '应查看授权协议，在许可范围内使用并遵守署名等要求', '开源软件没有任何使用条件'], answer: 2,
      explain: '网络作品同样受著作权保护。使用前应确认授权范围；开源软件也要遵守其开源许可证的要求。'
    },
    {
      id: 'se-s10', module: 'security', type: 'single', level: '基础', topic: '数据备份',
      stem: '为了防止硬盘损坏或勒索软件导致重要资料丢失，最合理的做法是（ ）。',
      options: ['只把资料放在同一个硬盘里', '定期做多份备份，并保留一份离线或异地副本', '把资料全部打印出来就万无一失', '从不更新系统'], answer: 1,
      explain: '备份应尽量做到多份、不同介质，并保留离线/异地副本，避免单点故障或被勒索软件一起加密。'
    },
    {
      id: 'se-s11', module: 'security', type: 'single', level: '基础', topic: 'AI 伦理',
      stem: '用生成式人工智能辅助学习时，下列做法恰当的是（ ）。',
      options: ['把 AI 生成的虚假信息直接当作事实发布', '用 AI 伪造同学的照片并传播', '核对 AI 给出的信息，必要时标注 AI 参与生成', '把 AI 生成内容当作自己的原创论文提交'], answer: 2,
      explain: 'AI 可能“一本正经地出错”，要核查来源与事实；不能伪造他人肖像、传播谣言或违反考试和学术诚信要求。'
    },
    {
      id: 'se-s12', module: 'security', type: 'single', level: '基础', topic: '数字足迹',
      stem: '关于个人在网络上留下的“数字足迹”，下列说法正确的是（ ）。',
      options: ['只要删除本地浏览记录，所有网络信息就立即彻底消失', '发布前应考虑后果，网络信息可能被复制、传播并长期留存', '在匿名账号后就可以随意攻击他人', '只有图片会留下数字足迹'], answer: 1,
      explain: '网络上的内容可能被截图、转载、缓存。即使删除本地记录，也不等于所有副本都消失，因此发布前要三思。'
    }
  );
})();
