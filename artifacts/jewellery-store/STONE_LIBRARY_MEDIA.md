# Stone Library 图片与视频制作规范

## HELORA photography direction

All new product photography should feel like a page from a quiet independent design journal:

- Use soft, even daylight or a large diffused source with pale or white backgrounds.
- Prioritise specimen-like closeups of the jewellery or loose stone, with generous negative space and clear edges.
- Use fewer lifestyle scenes; when a hand or body is necessary, keep it secondary to the object and avoid busy settings.
- Keep colour quiet and material-led. Avoid coloured gradients, dramatic shadows, glossy studio effects, or decorative props.
- Supply consistent front, side, 45-degree, scale, and detail crops so the media gallery reads as a considered archive.

Stone Library 采用渐进增强的图片/视频画廊。图片始终是基础体验；只有产品记录包含有效的 WebM 或 MP4 素材时，页面才会显示视频入口和控制按钮。

## 视频拍摄规格

- **时长：** 4–6 秒，并剪辑为无缝循环。
- **背景：** Pale neutral or white, evenly lit, with abundant negative space. Avoid dark gradients and decorative colour.
- **拍摄方式：** 宝石固定于旋转台，缓慢 360 度自转。建议转速控制在 6–8 秒转完一圈；最终使用的 4–6 秒循环只需覆盖多个刻面的光影变化。
- **打光：** Use one broad, soft source from above or slightly to the side. Reveal facets without hard shadows or blown highlights.
- **输出格式：** WebM 为主要格式，MP4 作为兼容性备用。
- **文件大小：** 每个文件控制在 2 MB 以内。
- **分辨率：** 1080 × 1080，正方形构图，统一适配列表卡片和详情媒体区。
- **视频封面：** 同步导出一张正方形静态封面，用于播放前展示，以及视频加载失败时的图片回退。

## 建议画廊顺序

1. 正面图
2. 旋转展示火彩的视频
3. 侧面图
4. 45 度角图
5. 使用硬币或尺子的比例参考图

## 产品数据接入

将制作完成并由 Vite 导入的素材 URL 填入该宝石可选的 `video` 字段：

```ts
video: {
  webm: '/media/stones/stone-id-rotation.webm',
  mp4: '/media/stones/stone-id-rotation.mp4',
  poster: '/media/stones/stone-id-video-poster.jpg',
}
```

请优先把素材放入 `attached_assets/stones/` 并通过模块导入取得构建后的 URL，不要在组件中写死开发域名或根路径。

列表页和详情页初次渲染时不会创建视频请求。只有桌面端 hover、移动端点击播放按钮，或用户选择详情页视频缩略图后，视频来源才会进入页面并开始加载。

## 性能验收

- 视频请求失败时必须继续显示静态图片。
- Stone Library 视频禁止使用 `preload="auto"`。
- 两种格式均需压缩至 2 MB 以下，同时避免明显损坏刻面细节。
- 新素材发布前，需在限速网络下使用中端手机验证播放和滚动流畅度。