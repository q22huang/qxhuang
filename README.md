# 个人主页：GitHub Pages 发布文件

## 上传步骤

1. **先解压发布 ZIP，不要把 ZIP 本身上传到 GitHub。**
2. 打开解压后的文件夹，里面应直接看到 `index.html`、其他 HTML、`assets` 和 `zh` 等内容。
3. 在 GitHub 仓库根目录选择 **Add file → Upload files**，把这些文件及 `assets`、`zh` 文件夹一起拖入。不要只上传 `index.html`，也不要拖最外面那层文件夹。
4. 等待所有文件上传完成，再点击 **Commit changes**。
5. 首次发布，在 **Settings → Pages** 中选择 **Deploy from a branch → main → /(root)**。后续更新上传并覆盖同名文件即可。

仓库根目录应包含：

```text
index.html
research.html
publications.html
teaching.html
service.html
group.html
fieldwork.html
data.html
assets/
zh/
.nojekyll
README.md
```

此包包含中英文页面、地图程序、个人照片和9张合照；调研视频继续通过师大云盘链接访问。照片没有重新压缩。公开页面不需要上传内容编辑器及包含图片的 JSON 备份。

## 以后如何修改

请保留电脑上的完整编辑版。打开其中的 `editor.html`，修改后点击 **导出发布 ZIP**，然后重复上面的解压和上传步骤。更新完成后也可点击 **保存完整编辑备份**，下载包含最新资料、照片和编辑器的完整 ZIP，留在本机保存。下次编辑使用最新备份里的编辑器。

发布包用于网站展示，不作为完整编辑备份。不要用发布包替换电脑上的完整编辑版。

## 上传大小报错

GitHub 网页上传限制为每个文件25 MiB，一次最多100个文件。限制针对单个文件，并非解压后文件夹的总大小。如果出现 file is too large，请先检查待上传列表中是否包含完整 ZIP、视频、原始照片压缩包或编辑备份。先移除失败的待上传项，再上传解压后的发布文件。

官方说明：https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository

地图底图和外部数据／视频链接需要联网。上传文件并提交后，请等待 GitHub Pages 的部署任务完成。
