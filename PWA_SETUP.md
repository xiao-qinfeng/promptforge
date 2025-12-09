# PWA 配置指南

## 已完成的工作

✅ **核心配置文件**
- `manifest.json` - PWA 应用清单，包含应用元数据和图标配置
- `sw.js` - Service Worker 文件，实现离线缓存功能
- `serviceWorker.ts` - Service Worker 注册工具
- `favicon.svg` - SVG 图标（自动生成）

✅ **HTML 更新**
- 添加 PWA 相关的 meta 标签（theme-color, description 等）
- 添加 iOS 支持标签（apple-mobile-web-app-*）
- 添加 manifest 和图标链接

✅ **应用集成**
- 在 `index.tsx` 中注册 Service Worker
- 支持开发和生产环境

## 需要手动完成的步骤

### 1. 生成 PWA 图标

你需要生成以下 PNG 图标文件：

#### 使用在线工具生成（推荐）
1. 访问 [PWA Icon Generator](https://www.pwabuilder.com/imageGenerator) 或 [Favicon Generator](https://realfavicongenerator.net/)
2. 上传 `favicon.svg` 或使用你自己的图标
3. 生成并下载所有尺寸的图标
4. 将生成的文件放到项目根目录

#### 需要的图标文件
- `icon-192.png` - 192x192 px (必须)
- `icon-512.png` - 512x512 px (必须)
- `favicon-32x32.png` - 32x32 px
- `favicon-16x16.png` - 16x16 px
- `apple-touch-icon.png` - 180x180 px (iOS 主屏幕图标)

### 2. 生成交互截图（可选）

为了提供更好的安装体验，可以添加应用截图：

- `screenshot-wide.png` - 1280x720 px (宽屏设备)
- `screenshot-narrow.png` - 390x844 px (窄屏移动设备)

### 3. 使用 ImageMagick 生成图标（开发者方式）

如果安装了 ImageMagick，可以使用以下命令：

```bash
# 安装 ImageMagick
# macOS: brew install imagemagick
# Ubuntu: sudo apt-get install imagemagick

# 生成各种尺寸的图标
convert favicon.svg -resize 192x192 icon-192.png
convert favicon.svg -resize 512x512 icon-512.png
convert favicon.svg -resize 32x32 favicon-32x32.png
convert favicon.svg -resize 16x16 favicon-16x16.png
convert favicon.svg -resize 180x180 apple-touch-icon.png
```

## 功能特性

### 离线支持
- 应用资源会被缓存，支持离线访问
- 页面会在网络不可用时显示缓存版本

### 安装提示
- 支持 Android Chrome 的安装提示
- 支持 iOS Safari 的"添加到主屏幕"功能

### 应用体验
- 独立应用模式（无浏览器地址栏）
- 自定义主题色
- iOS 状态栏样式优化

## 测试 PWA

### 本地测试
1. 启动开发服务器：`npm run dev`
2. 在浏览器中打开应用
3. 检查开发者工具：
   - Application > Manifest - 查看 manifest 配置
   - Application > Service Workers - 查看 SW 状态
   - Lighthouse - 运行 PWA 审计

### 生产环境测试
1. 构建应用：`npm run build`
2. 使用 http-server 启动：
   ```bash
   npm install -g http-server
   http-server -p 8080 -c-1
   ```
3. 在支持 PWA 的浏览器中测试安装功能

### 移动设备测试
1. 确保应用通过 HTTPS 访问（或 localhost）
2. Android Chrome 会显示"添加到主屏幕"提示
3. iOS Safari 可以通过分享菜单添加到主屏幕

## 调试 Service Worker

### 查看 Service Worker 日志
```javascript
// 在浏览器控制台中
navigator.serviceWorker.controller.postMessage({
  type: 'SKIP_WAITING'
});
```

### 清除缓存
```javascript
// 清除所有缓存
caches.keys().then(keys => keys.forEach(key => caches.delete(key)));
```

### 强制更新 Service Worker
1. 修改 `sw.js` 文件
2. 刷新页面（可能需要两次刷新）

## 优化建议

### 性能优化
- [ ] 添加资源版本控制（cache busting）
- [ ] 优化缓存策略，区分静态资源和 API 请求
- [ ] 添加缓存大小限制
- [ ] 实现增量更新

### 用户体验
- [ ] 添加离线状态提示
- [ ] 实现"新版本可用"通知
- [ ] 添加应用更新提示
- [ ] 优化启动画面

### 高级功能
- [ ] 推送通知
- [ ] 后台同步
- [ ] 应用内分享
- [ ] 文件处理

## 兼容性说明

### 支持的浏览器
- Chrome/Edge (Android/Desktop)
- Safari (iOS)
- Firefox (部分支持)
- Samsung Internet

### iOS 特别说明
- iOS 12.2+ 支持 PWA
- 不支持 Web App Banner（需要手动添加到主屏幕）
- 存储限制：约 50MB
- 不支持推送通知

## 部署注意事项

### HTTPS 要求
- PWA 必须通过 HTTPS 访问（localhost 除外）
- 确保 SSL 证书有效

### 服务器配置
确保服务器支持以下 MIME 类型：
```
application/json    json
application/javascript js
text/javascript     js
```

### CDN 和缓存
- Service Worker 文件不应被 CDN 缓存
- 设置合适的 Cache-Control 头部：
  ```
  sw.js: Cache-Control: no-cache
  manifest.json: Cache-Control: public, max-age=3600
  ```

## 故障排除

### Service Worker 无法注册
**问题**：`sw.js` 404 错误
**解决**：确保 sw.js 在网站根目录可访问

### Manifest 无法加载
**问题**：`manifest.json` 404 或 CORS 错误
**解决**：检查文件路径和服务器配置

### 安装按钮不显示
**问题**：浏览器不显示安装提示
**解决**：
- 检查是否满足 PWA 要求（HTTPS、manifest、SW）
- 在 Chrome DevTools > Application > Manifest 中查看错误
- 确保用户有足够互动（浏览器要求至少一次用户交互）

### iOS 无法安装
**问题**：添加到主屏幕后显示白屏
**解决**：
- 确保所有资源使用相对路径或正确的绝对路径
- 检查缓存策略是否正确配置
- 验证 SSL 证书是否被信任

## 相关资源

- [PWA 官方文档](https://web.dev/progressive-web-apps/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [Lighthouse PWA 审计](https://developer.chrome.com/docs/lighthouse/pwa/)
