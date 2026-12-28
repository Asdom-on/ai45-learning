# AI 应用开发与运维 45 天计划

在线学习页：https://asdom-on.github.io/ai45-learning/

45 天双线学习计划：主线 AI 应用开发（FastAPI、大模型 API、Streamlit 轻量工具、RAG 项目），辅线 AI 运维与模型部署（Docker、Ollama/vLLM、监控、压测、Kubernetes）。每天 4–5 小时，任务打勾、Python 练习判题、验收与笔记都在一页完成；计划后面有 97 道只给问题不给答案的模拟面试官问答，可随机抽题练习。视频点按钮在新标签页跳 Bilibili 原站观看（手机上可能唤起 App），看完回来打勾；本页不嵌入播放器（嵌入清晰度被 B 站压低）。

## 数据与隐私

- 进度、笔记、练习草稿和 API 设置只保存在访问者自己浏览器的 localStorage 中，本页不上传、不需要注册。
- 导出的进度 JSON 不含 API Key。换浏览器或设备前，先导出进度，再在新环境导入。
- 视频只提供跳到 Bilibili 原站的链接，不嵌入播放器；Python 练习首次运行会从公共 CDN 下载 Pyodide，并在独立 Worker 中运行。单独下载到本地时需 `py-worker.js` 与 `index.html` 同文件夹，并通过本地静态服务器（如 `python -m http.server`）打开；直接双击以 file:// 打开时 Chrome 等浏览器会拦截 Worker，站内判题起不来。
- API 设置由使用者自行填写；请只填写自己信任的服务商地址，不要把 Key 提交到 GitHub 或发给他人。

## 维护方式

- `main` 是 GitHub Pages 正式发布分支。
- 检查与整改先在本地逐版修改测试，全部轮次完成后一次性提交 `site-audit` 分支并建 PR 合并到 `main` 发布。
- 线上版本以正式站首屏版本行为准；分支/本地待发布版本在页脚版本说明中标注。
- 合并前检查：页面能打开、版本号一致、导入/导出进度可用、练习 Worker 路径可用、证据链接与 API 测试的安全限制未被放宽；`index.html`、`py-worker.js`、`404.html`、`og-cover.svg`、`robots.txt`、`sitemap.xml`、`README.md` 同批发布。
- 第 10 版起页面带 CSP（内容安全策略），Python 练习线程是同源文件 `py-worker.js`，必须与 `index.html` 一起发布；合并后实测：视频按钮跳 B 站原站、练习判题、API 测试（https 与 http://localhost）、导出进度/笔记/日历下载、浏览器控制台无 CSP 违规。改动资源加载方式（新 CDN 等）时同步更新 CSP；当前 CSP 不允许任何框架嵌入。
- 分享图：`og:image` 目前 PNG 优先（外部托管）、本站 `og-cover.svg` 兜底；待维护者把 `og-cover.png` 上传到仓库根目录后，改为只留自托管 PNG 一条。

## 内容说明

学习资源与岗位链接为第三方公开页面，版权与可用性以原站为准；岗位样本有抓取日期，投递前请以官方页面为准。

## 反馈

链接失效、视频下架或页面问题，请到 [GitHub Issues](https://github.com/Asdom-on/ai45-learning/issues) 反馈，写清第几天、哪个链接。不要在 Issue 里贴 API Key、密码或个人进度文件。

注意：同一 GitHub 账号下的其他 GitHub Pages 站点与本站同源、共享 localStorage 区域，不要在同一账号下部署来历不明的网页代码。
