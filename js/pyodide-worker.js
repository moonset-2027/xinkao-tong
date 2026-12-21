/* 信考通 · 浏览器内 Python 运行器（Pyodide / WebAssembly）
 * 完全在访客浏览器中运行，不需要任何服务端 Python 或代码执行接口。
 * 由 app.js 按需以 module worker 创建；超时会 terminate 整个 Worker。
 */
import { loadPyodide } from './vendor/pyodide/pyodide.mjs';

const RUNTIME_BASE = new URL('./vendor/pyodide/', import.meta.url).href;
let pyodidePromise = null;

function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = loadPyodide({ indexURL: RUNTIME_BASE });
  }
  return pyodidePromise;
}

const WRAPPER = String.raw`
import io, sys, traceback, contextlib
__xxk_out = io.StringIO()
__xxk_err = io.StringIO()
__xxk_exit = 0
try:
    with contextlib.redirect_stdout(__xxk_out), contextlib.redirect_stderr(__xxk_err):
        exec(compile(__xxk_user_code__, '<answer>', 'exec'), {'__name__': '__main__'})
except SystemExit as __xxk_e:
    __xxk_exit = __xxk_e.code if isinstance(__xxk_e.code, int) else (0 if __xxk_e.code is None else 1)
    if __xxk_exit not in (0, 1):
        __xxk_exit = 1
    if __xxk_exit:
        __xxk_err.write('SystemExit: ' + str(__xxk_e.code))
except BaseException:
    __xxk_exit = 1
    __xxk_err.write(traceback.format_exc())
__xxk_stdout = __xxk_out.getvalue()
__xxk_stderr = __xxk_err.getvalue()
`;

async function execute(code) {
  const pyodide = await getPyodide();
  pyodide.globals.set('__xxk_user_code__', String(code || ''));
  pyodide.runPython(WRAPPER);
  const stdout = pyodide.globals.get('__xxk_stdout');
  const stderr = pyodide.globals.get('__xxk_stderr');
  const exitCode = Number(pyodide.globals.get('__xxk_exit')) || 0;
  return {
    stdout: stdout == null ? '' : String(stdout),
    stderr: stderr == null ? '' : String(stderr),
    exitCode
  };
}

self.onmessage = async (event) => {
  const data = event.data || {};
  if (!data || data.type !== 'run' || typeof data.id !== 'number') return;
  try {
    await getPyodide();
    self.postMessage({ type: 'started', id: data.id });
    const result = await execute(data.code);
    self.postMessage({ type: 'result', id: data.id, ok: true, ...result });
  } catch (err) {
    self.postMessage({
      type: 'result',
      id: data.id,
      ok: false,
      error: String((err && err.stack) || err || 'Python 环境加载或运行失败')
    });
  }
};
