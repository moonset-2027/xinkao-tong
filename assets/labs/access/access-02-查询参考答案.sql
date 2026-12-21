-- 信考通 · Access 操作题 · 图书借阅管理 · 查询参考答案
-- 使用方式：在 Access 的“查询设计 → SQL 视图”中粘贴并运行，保存为对应查询名称。

-- 查询 1：已归还借阅明细
SELECT 读者.姓名, 图书.书名, 借阅.借阅日期, 借阅.归还日期
FROM (读者 INNER JOIN 借阅 ON 读者.读者号 = 借阅.读者号)
     INNER JOIN 图书 ON 借阅.书号 = 图书.书号
WHERE 借阅.状态 = '已归还'
ORDER BY 借阅.借阅日期 ASC;

-- 查询 2：各类图书借阅次数
SELECT 图书.分类, COUNT(*) AS 借阅次数
FROM 图书 INNER JOIN 借阅 ON 图书.书号 = 借阅.书号
GROUP BY 图书.分类
ORDER BY COUNT(*) DESC;

-- 查询 3：未归还图书
SELECT 读者.姓名, 图书.书名, 借阅.借阅日期
FROM (读者 INNER JOIN 借阅 ON 读者.读者号 = 借阅.读者号)
     INNER JOIN 图书 ON 借阅.书号 = 图书.书号
WHERE 借阅.状态 = '未归还'
ORDER BY 借阅.借阅日期 DESC;

-- 核对：读者 10 条、图书 8 条、借阅 15 条（已归还 9、未归还 6）。
-- 已归还明细 9 条；未归还 6 条；分类借阅次数：科技 6、科普 4、文学 3、历史 2。
