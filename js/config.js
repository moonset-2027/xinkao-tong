/* 信考通 · 江苏信息技术合格考 —— 基础配置
 * 所有题目均为原创仿真练习，不是官方真题。
 */
(function () {
  const XXK = (window.XXK = window.XXK || {});

  XXK.exam = {
    name: '江苏省普通高中学业水平合格性考试',
    subject: '信息技术',
    shortName: '江苏信息技术合格考',
    year: 2027,
    examStart: '2027-01-09T00:00:00+08:00',
    examEnd: '2027-01-11T23:59:59+08:00',
    duration: 60,
    total: 100,
    firstExamLabel: '1 月 9 日首场（具体场次以准考证为准）',
    dailyGoal: 12,
    intro:
      '2027 年江苏信息技术合格考采用上机测试：60 分钟、满分 100 分。复习主干是必修《数据与计算》和《信息系统与社会》，重点拿下 Python、表格、Access 与基础选择题。',
    structure: [
      { id: 'single', label: '单项选择题', detail: '25 题 × 2 分', score: 50, count: 25, tone: 'ink' },
      { id: 'python', label: 'Python 程序题', detail: '2 题 × 10 分', score: 20, count: 2, tone: 'blue' },
      { id: 'office', label: '表格 / Access 操作', detail: '随机 1 题 × 10 分', score: 10, count: 2, tone: 'green' },
      { id: 'comp', label: '综合题', detail: '1 题，含多类小题', score: 20, count: 1, tone: 'orange' }
    ]
  };

  XXK.modules = [
    {
      id: 'python',
      no: '01',
      name: 'Python 程序设计',
      short: 'Python',
      kicker: '把思路写成代码',
      desc: '输入输出、分支循环、列表字符串，以及常考的“补全程序”。',
      color: '#3f54d8',
      soft: '#e9edff',
      icon: 'code'
    },
    {
      id: 'excel',
      no: '02',
      name: '表格处理',
      short: '表格',
      kicker: '公式、排序与图表',
      desc: 'Excel / WPS 表格通用：函数、绝对引用、筛选、分类汇总。',
      color: '#117b58',
      soft: '#e3f4eb',
      icon: 'table'
    },
    {
      id: 'access',
      no: '03',
      name: '数据库 Access',
      short: 'Access',
      kicker: '表、查询与 SQL',
      desc: '字段与记录、主键、导入数据、选择查询和常用 SQL。',
      color: '#c24e2d',
      soft: '#fcebe3',
      icon: 'database'
    },
    {
      id: 'data',
      no: '04',
      name: '数据与编码',
      short: '数据',
      kicker: '进制、容量与编码',
      desc: '二进制、图像声音容量、字符编码、数据与信息的关系。',
      color: '#9a7208',
      soft: '#fff4d4',
      icon: 'binary'
    },
    {
      id: 'system',
      no: '05',
      name: '信息系统与网络',
      short: '系统',
      kicker: '硬件、网络与新技术',
      desc: '计算机组成、网络协议、物联网、人工智能与信息系统。',
      color: '#247691',
      soft: '#e3f3f8',
      icon: 'network'
    },
    {
      id: 'algo',
      no: '06',
      name: '算法与程序',
      short: '算法',
      kicker: '流程图与经典算法',
      desc: '算法特征、流程图、枚举、二分查找、递归与排序。',
      color: '#6948b3',
      soft: '#eee8fb',
      icon: 'flow'
    },
    {
      id: 'security',
      no: '07',
      name: '安全与信息素养',
      short: '安全',
      kicker: '安全意识、法规与伦理',
      desc: '病毒防范、密码与认证、隐私保护、知识产权和 AI 伦理。',
      color: '#367358',
      soft: '#e4f1e8',
      icon: 'shield'
    }
  ];

  XXK.sources = [
    {
      tag: '官方 · 考试时间',
      title: '我省公布 2027 年普通高中学业水平合格性考试时间',
      org: '江苏省教育考试院',
      date: '2026-09-11',
      url: 'https://www.jseea.cn/webfile/index/index_zkxx/2026-09-11/7504118388461932544.html',
      used: '信息技术机考时间为 2027 年 1 月 9—11 日，每天 6 场，每场 60 分钟。'
    },
    {
      tag: '官方 · 试卷结构',
      title: '江苏省普通高中学业水平合格性考试试卷结构（2021 年发布）',
      org: '江苏省教育考试院',
      date: '2021-11-04',
      url: 'https://www.jseea.cn/webfile/upload/2021/11-08/14-27-3401951369543824.pdf',
      used: '信息技术：上机测试，60 分钟，满分 100 分；单选 25 题共 50 分；非选择题含操作题、综合题共 4 题共 50 分。'
    },
    {
      tag: '官方 · 考试范围',
      title: '江苏省普通高中学业水平考试实施方案',
      org: '江苏省高等学校招生委员会',
      date: '2019-04-22',
      url: 'http://www.jiangsu.gov.cn/module/download/downfile.jsp?classid=0&filename=c2589d567e7c4505b8bba3cc493c93bb.pdf',
      used: '合格性考试以必修课程要求为准，复习主干为必修 1、必修 2。'
    },
    {
      tag: '官方转载 · 上机流程',
      title: '2026 年普通高中信息技术考试考生守则及考生作答须知',
      org: '扬州教育考试院（转载省考试院）',
      date: '2026-01-08',
      url: 'http://jyj.yangzhou.gov.cn/jygl/zsks/ptgxzsxx/art/2026/art_2d8efbd9260c4bf7898f1c7f23f4ac56.html',
      used: '操作题需点“开始作答”，在真实应用中修改并保存，关闭应用；重做前要关闭当前应用。'
    },
    {
      tag: '公开汇总 · 题型拆分',
      title: '江苏 2027 合格考时间公布！各科试卷题型 + 考点汇总',
      org: '微信公众号公开文章',
      date: '2026',
      url: 'http://mp.weixin.qq.com/s?__biz=Mzk0MDY0NDc5MQ==&mid=2247561125&idx=1&sn=6295e240bfece080b9e612835e235eb0',
      used: '据公开题型汇总：操作题 3 道共 30 分，其中表格 / Access 随机 1 题 10 分、Python 2 题 20 分，综合题 20 分。该拆分非省考试院原文件条目，请以学校最新通知为准。'
    }
  ];

  XXK.disclaimer = [
    '“信考通”是个人备考练习网站，与江苏省教育考试院、学校及任何考试机构无关。',
    '题目依据公开考试结构、常见考点与教材主干原创编写，属于仿真练习，不是官方真题，也不承诺命中原题。',
    '“操作题”页提供四道可下载真实素材的上机题，需在 WPS 表格 / Excel、Access 或 Python 中完成；模拟卷里的操作题仍是网页仿真，用于练采分点。',
    'Python 在线判分在本地完整版由本机 Python 服务运行，在公网静态版由浏览器内的 WebAssembly Python 运行；代码不会上传到站外。',
    '考试时间、题型与分值以省教育考试院、准考证和学校最新通知为准。'
  ];

  XXK.note = '选择题练手感，操作题练流程，错题回到“为什么”。';
})();
