/* 信考通 · WorkBuddy 公网静态版
 * 静态托管：不调用本地 /api/run-python，不执行服务器端代码。
 * Python 操作题由访客浏览器内的 Pyodide（WebAssembly）运行并判分。
 */
(function () {
  const XXK = (window.XXK = window.XXK || {});
  XXK.deploy = { mode: 'static', pythonLab: true, pythonLabEngine: 'pyodide' };
})();
