# Video Designer Portfolio

这是一个视频设计师作品网站草稿，适合部署到 GitHub Pages、Netlify 或其他静态网站平台。

## 文件说明

- `index.html`：网页结构
- `styles.css`：视觉样式与响应式布局
- `script.js`：作品数据、分类筛选、视频播放交互
- `.nojekyll`：用于 GitHub Pages，避免静态文件被 Jekyll 处理

## GitHub Pages 发布方式

1. 在 GitHub 新建一个仓库，例如 `video-designer-portfolio`
2. 上传本文件夹内的所有文件到仓库根目录
3. 打开仓库 `Settings`
4. 进入 `Pages`
5. 在 `Build and deployment` 中选择：
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
6. 保存后等待 1-2 分钟，GitHub 会生成访问网址

## 替换视频

当前视频为占位视频。正式使用时，可以在 `script.js` 中替换视频地址。

如果每个项目需要不同视频，建议把视频文件放到 `videos/` 文件夹，并为每个项目增加独立的 `video` 字段。
