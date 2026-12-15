# Mingkang Lu · 鲁铭康

[English](https://wsdbybyd.github.io/) · [中文](https://wsdbybyd.github.io/zh/) · [Tech Blog](https://wsdbybyd.github.io/blog/) · [Essay](https://wsdbybyd.github.io/blog/essay/)

## 维护与预览

本仓库的 source 分支保存 Hexo 源码，main 分支供 GitHub Pages 发布。使用 Node.js 22.12+ 和 Pandoc 3，在项目根目录执行以下命令。

```powershell
npm ci
npm run build
npm run server
```

本地预览地址为 http://localhost:4000/ 。构建会核对文章分类、页内链接和图片路径。

- 在 `themes/orbit/layout/home.ejs` 编辑中英文简介、联系方式与教育经历。
- 在 `source/_data/profile.json` 编辑动态、科研、工程项目和荣誉。每组内容先英文后中文。
- 在 `themes/orbit/source/assets/` 更新 portrait.jpg 和 Mingkang-Lu-CV.pdf。请使用适合公开传播的简历。
- 在 `source/_posts/` 添加 Markdown 文章，同名文件夹存放图片。可运行 `npx hexo new post "标题"`。分类填“随笔”或 Essay 即可收录到 Essay，旧分类“思考”和“测试”也归入随笔。其他分类默认属于 Tech Blog。日期和文件名共同决定文章网址。
- 在 `themes/orbit/source/assets/site.css` 调整样式。字体随站点发布，授权文件见 assets/outfit-license.txt。

## 发布

如需从 GitHub 重新获取项目，请执行 `git clone -b source https://github.com/wsdbybyd/wsdbybyd.github.io.git`。确认本机 Git 凭据有推送权限，勿将令牌写入仓库。

提交需要公开的源码并推送至 source 分支，再执行 `npm run deploy`。脚本会重新构建和检查，使用独立的 .publish 目录拉取 main 并正常推送，不强制覆盖历史。若有旧文件缺失，脚本会停下列出清单，便于核对。public 是可重新生成的目录。

主页布局参考 [Weidong Tang 的个人主页](https://wd7ang.github.io/)。
