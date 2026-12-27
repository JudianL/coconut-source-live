# coconut-source-live

两棵椰子树音源公开运行时分发仓库（仅用于瓜子音乐在线导入/自动更新）。

- 固定地址（jsDelivr）：`https://cdn.jsdelivr.net/gh/JudianL/coconut-source-live@main/latest.js`
- 固定地址（GitHub raw）：`https://raw.githubusercontent.com/JudianL/coconut-source-live/main/latest.js`
- 当前版本：母带 v5.7（仅 QQ音乐 / 网易云音乐；仅无损及以上档位；QQ 新增海棠网关无损，修复 vkeys 等失效）
- 私有定稿归档：`JudianL/coconut-source-final-builds`

`source.txt`：第 1 行为当前定稿脚本的 CDN 链接，第 2 行为 SHA-256；推送后 GitHub Actions 自动下载校验并更新 `latest.js`。
