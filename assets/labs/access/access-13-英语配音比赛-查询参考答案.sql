-- 信考通 · Access 操作题 · 英语配音比赛 · 查询参考答案
-- 使用方式：在 Access 的“查询设计 → SQL 视图”中粘贴、运行并保存为对应查询名。

-- 已完成明细
SELECT 学生.姓名, 项目.项目名称, 记录.日期
FROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)
     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号
WHERE 记录.状态 = '已完成'
ORDER BY 记录.日期 ASC;

-- 各类别完成数量
SELECT 项目.类别, COUNT(*) AS 完成数量
FROM 项目 INNER JOIN 记录 ON 项目.项目编号 = 记录.项目编号
WHERE 记录.状态 = '已完成'
GROUP BY 项目.类别
ORDER BY COUNT(*) DESC;

-- 待处理名单
SELECT 学生.姓名, 项目.项目名称, 记录.日期
FROM (学生 INNER JOIN 记录 ON 学生.学号 = 记录.学号)
     INNER JOIN 项目 ON 记录.项目编号 = 项目.项目编号
WHERE 记录.状态 = '待处理'
ORDER BY 记录.日期 DESC;

-- 核对：学生 10 条、项目 8 条、记录 16 条（已完成 10、待处理 5、已取消 1）。
-- 已完成明细 10 条；待处理名单 5 条；各类别完成数量：电影片段 4、动画片段 3、纪录片片段 2、音乐剧片段 1。
