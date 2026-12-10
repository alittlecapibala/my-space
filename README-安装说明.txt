# MY SPACE PWA 更新包

本包把现有 MY SPACE 网站升级为可安装的 PWA。

## 上传方式
1. 解压本 ZIP。
2. 打开 GitHub 仓库 `alittlecapibala/my-space`。
3. 将包内 `index.html` 替换仓库根目录的旧 `index.html`。
4. 将 `manifest.webmanifest`、`service-worker.js` 和整个 `icons` 文件夹上传到仓库根目录。
5. Commit changes，等待 GitHub Pages 更新。

## 说明
- 保留现有 Supabase 登录、数据读写与邮箱回跳地址。
- Service Worker 只缓存本站应用外壳，不缓存 Supabase API 或用户数据。
- PWA 安装需要 HTTPS；GitHub Pages 已使用 HTTPS。
- 首次部署后用 Chrome/Edge 打开网站，等待页面加载完成，再使用“安装 MY SPACE 到手机”按钮或浏览器菜单安装。
- iPhone/iPad：Safari 打开网站，点击分享，再选“添加到主屏幕”。
- APK 是下一阶段：待 PWA 正式上线并验证后，再用 PWABuilder 打包，避免 APK 指向未完成版本。
