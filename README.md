# DQstudio

动物园、我的家、我的学校、超级商场共 28 个场景，支持点读和填词。直接打开 index.html，或安装 Node.js 之后运行 npm start 并访问 http://127.0.0.1:4173/ 。学习记录保存在当前浏览器。

## 完整项目

如果下载的是分组 ZIP，请先全部解压到同一目录，保留目录结构。应用可以独立运行。插图、音频、字体原文件可用于后续编辑。

- lesson 目录包含源码、四个主题的运行素材与坐标、图标和构建测试脚本。运行 npm test 进行检查，运行 npm run build 重建 index.html。普通构建仅需要 Node.js。
- 原风格插图、我的家插图、学校插图、超级商场为原图与相应资料。运行时场景与音频来自 lesson 下的媒体 JSON。更新原图后需同步打包进对应 JSON。商场可以另装 sharp 后运行 node lesson/pack-market.cjs 更新。
- 主题图标保留透明原图。音频目录是现有内嵌录音的独立副本。配音方案为待录制清单和示例。无录音的单词需要设备支持中英文语音合成。
- 中文使用江城圆体 600W，字体遵循 lesson/fonts/OFL.txt。网页内嵌 WOFF2 子集。新增汉字时先安装 fonttools 和 brotli，执行 python3 lesson/fonts/subset.py 后重新构建。
