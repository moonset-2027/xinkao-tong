/* 信考通 · 两套网页仿真卷
 * 结构：25 道单选 (50) + 3 道操作题 (30) + 1 道综合题 (20) = 100 分
 * 每题 2 分，共 50 个得分点；多选题须全部选对才得分。
 */
(function () {
  const XXK = window.XXK;
  XXK.mocks = [
    {
      id: 'mock-a',
      code: 'A',
      title: '冲刺卷 A',
      subtitle: '基础打底 · 表格方向',
      tags: ['基础题为主', '操作三练表格', '60 分钟'],
      desc: '按公开题型结构组织的网页仿真卷：25 道单选、3 道操作、1 道综合。操作三为表格方向，适合先把手感练稳。',
      duration: 60,
      sections: [
        {
          id: 'single', title: '一、单项选择题', perQuestion: 2,
          desc: '共 25 小题，每题 2 分，共 50 分。每题只有一个正确选项。',
          ids: [
            'py-s01', 'py-s03', 'py-s05', 'py-s10',
            'ex-s01', 'ex-s02', 'ex-s04',
            'ac-s01', 'ac-s02', 'ac-s07',
            'da-s02', 'da-s05', 'da-s06', 'da-s11',
            'sy-s01', 'sy-s06', 'sy-s07', 'sy-s12',
            'al-s01', 'al-s02', 'al-s06',
            'se-s01', 'se-s02', 'se-s03', 'se-s09'
          ]
        },
        {
          id: 'py1', title: '二、操作题（一）· Python', perQuestion: 2,
          desc: '共 5 空，每空 2 分，共 10 分。请按题意填写代码、运行结果或正确步骤。',
          ids: ['py-f07', 'py-f08', 'py-f12', 'py-f19', 'py-o01']
        },
        {
          id: 'office', title: '三、操作题（二）· 表格', perQuestion: 2,
          desc: '共 5 小题，每题 2 分，共 10 分。本卷练表格（Excel / WPS 表格）方向，Access 方向见 B 卷。',
          ids: ['ex-f01', 'ex-f04', 'ex-f05', 'ex-f10', 'ex-o01']
        },
        {
          id: 'py2', title: '四、操作题（三）· Python', perQuestion: 2,
          desc: '共 5 空，每空 2 分，共 10 分。注意整除、条件、循环与列表的综合运用。',
          ids: ['py-f09', 'py-f15', 'py-f16', 'py-f17', 'py-f20']
        },
        {
          id: 'comp', title: '五、综合题', perQuestion: 2,
          desc: '阅读材料，完成 10 道小题。判断、多选混合，每题 2 分，共 20 分。多选题须全部选对才得分。',
          context: '某校图书馆准备升级自助借阅系统。读者通过校园卡入馆，在自助机上检索图书、办理借阅和归还；系统每天记录大量借阅数据。管理员准备用电子表格和数据库整理数据，并借助程序统计结果。请结合所学知识，完成下列小题。',
          ids: ['ju-01', 'ju-02', 'ju-03', 'ju-04', 'ju-05', 'mu-01', 'mu-02', 'mu-03', 'mu-04', 'mu-05']
        }
      ]
    },
    {
      id: 'mock-b',
      code: 'B',
      title: '冲刺卷 B',
      subtitle: '综合提速 · Access 方向',
      tags: ['覆盖全模块', '操作三练 Access', '60 分钟'],
      desc: '第二套网页仿真卷，操作三换成 Access 方向。两套合练，表格与数据库都不慌。',
      duration: 60,
      sections: [
        {
          id: 'single', title: '一、单项选择题', perQuestion: 2,
          desc: '共 25 小题，每题 2 分，共 50 分。每题只有一个正确选项。',
          ids: [
            'py-s08', 'py-s14', 'py-s16', 'py-s17',
            'ex-s03', 'ex-s08', 'ex-s09',
            'ac-s03', 'ac-s08', 'ac-s09',
            'da-s01', 'da-s03', 'da-s10', 'da-s13',
            'sy-s02', 'sy-s08', 'sy-s11', 'sy-s14',
            'al-s04', 'al-s07', 'al-s09',
            'se-s04', 'se-s06', 'se-s07', 'se-s11'
          ]
        },
        {
          id: 'py1', title: '二、操作题（一）· Python', perQuestion: 2,
          desc: '共 5 空，每空 2 分，共 10 分。请按题意填写代码、运行结果或正确步骤。',
          ids: ['py-f01', 'py-f03', 'py-f06', 'py-f11', 'py-f14']
        },
        {
          id: 'office', title: '三、操作题（二）· Access', perQuestion: 2,
          desc: '共 5 小题，每题 2 分，共 10 分。本卷练 Access 方向，表格方向见 A 卷。',
          ids: ['ac-f03', 'ac-f07', 'ac-f09', 'ac-f13', 'ac-o01']
        },
        {
          id: 'py2', title: '四、操作题（三）· Python', perQuestion: 2,
          desc: '共 5 空，每空 2 分，共 10 分。注意取余、切片、乘方和类型转换。',
          ids: ['py-f02', 'py-f05', 'py-f10', 'py-f18', 'py-f13']
        },
        {
          id: 'comp', title: '五、综合题', perQuestion: 2,
          desc: '阅读材料，完成 10 道小题。判断、多选混合，每题 2 分，共 20 分。多选题须全部选对才得分。',
          context: '某班开展“校园垃圾分类”项目式学习：用传感器记录投放次数，用电子表格整理调查数据，用 Python 分析数据，并把结果发布在校园网上。请结合所学知识，完成下列小题。',
          ids: ['ju-06', 'ju-07', 'ju-08', 'ju-09', 'ju-10', 'mu-06', 'mu-07', 'mu-08', 'mu-09', 'mu-10']
        }
      ]
    }
  ];
})();
