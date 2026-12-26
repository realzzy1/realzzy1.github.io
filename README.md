# 张志宇 · Zhiyu Zhang

[个人主页](https://realzzy1.github.io/) · [English](https://realzzy1.github.io/?lang=en) · [研究工作](https://realzzy1.github.io/#research) · [科研成果](https://realzzy1.github.io/#outputs)

## 发布

GitHub Pages 从 main 构建。修改文字、脚本、简历或电子名片后，按原文件名提交。保留 Jekyll 前置区、build 变量和 version.json。以 Pages 发布流程成功和[版本记录](https://realzzy1.github.io/version.json)中的 revision 为准。

## 图像

插图和照片使用内容摘要，改文字时无需重新下载全部图片。替换相册原图时，同步导出对应的 thumb- 文件，保持构图，WebP 长边 168 像素。新图片的引用可先写成 image.webp?v=000000000000。发布前在完整仓库中运行以下命令，随图片一起提交有变化的 index.html 和 style.css。

```sh
python3 update-media.py
```

也可在网页编辑时为新图片改用新文件名并同步更改引用。中英文分享卡、简历和电子名片随 Pages 构建自动更新。

## 验证

- 首次打开、从后台或浏览历史恢复和重新联网时，页面会自动检查版本。检测到新构建时，浏览器重新获取页面，随后移除临时参数。
- 复查中英文下载链接、证书及相册的打开和返回，以及手机竖屏和横屏。确认 [结构](https://realzzy1.github.io/#assembly)、[酶研究](https://realzzy1.github.io/#enzyme) 和 [发酵放大](https://realzzy1.github.io/#fermenter) 均定位到对应内容。
- 三维展示基于 [RCSB PDB 2VNP](https://www.rcsb.org/structure/2VNP) 的 A 链公开坐标。动态插图为示意，研究图表中的相对指数以对照为 100。
