# 公民 / Citizen

独立的 WikiKernel 皮肤子扩展，参照 [OTOMAD Wiki 的公民皮肤](https://otomad.wiki/Special:%E7%89%88%E6%9C%AC)移植。使用参考站实际的 Citizen 基础样式、Roboto 字体和图标；保留 56px 桌面侧栏、右侧目录、手机底部导航、浮动菜单及浅色和深色外观。

默认使用中性背景和蓝色强调色 `#3366cc`。站点名称沿用内核设置；行政员可在「特殊:权限配置 → 内容与插件 → 公民皮肤」配置强调色与标志。用户可从工具栏的外观按钮调整颜色、字号、页面宽度和视觉效果，选择保存在当前浏览器。

## 构建与使用

本目录使用独立 Git 仓库维护，作为 WikiKernel 的 `plugin/citizen` 子目录开发。构建依赖宿主工程的 `common` SPI 和统一 Gradle 配置；以下命令在 WikiKernel 根目录执行：

```powershell
.\gradlew.bat :plugin:citizen:test :plugin:citizen:jar --offline
```

将 `plugin/citizen/build/libs/citizen-1.0.0.jar` 放进实例的插件目录后启动，登录用户可在「特殊:外观」选择公民（Citizen）。临时预览在页面 URL 后添加 `?useskin=citizen`。作为站点默认皮肤时，在实例配置中设置：

```yaml
wikikernel:
  skins:
    default-skin: citizen
```

插件只依赖 `common` SPI，独立提供模板、消息资源和静态文件。所有字体和图标均随 jar 分发，页面加载无需访问参考站。正文、版本信息、权限、导航和扩展钩子来自当前 WikiKernel 实例。

## 复杂词条验收样例

`src/test/resources/fixtures/observatory.wiki` 是虚构的「镜湖轨道观测站」长词条，覆盖模板信息框、五级标题、正文环绕图片、列表、定义、长代码、合并表头的七列表格、画廊、数学公式、重复引用、分类和评论。先上传 `fixtures/images/` 中的三幅原创示意图，再将 `observatory-infobox.wiki` 保存为「模板:公民观测站信息框」，最后保存词条。公式、脚注和评论分别需要 math、cite、comments 扩展。测试内容不随插件主 jar 发布。

验收时分别检查浅色、深色及 320 / 390 / 768 / 1120 / 1440 / 1920px 宽度；确认桌面信息框环绕、手机表格滚动、深层目录跳转、脚注跳转、图片比例、编辑预览和单次评论提交，并检查分类、文件、历史、差异、搜索、最近更改及站点管理页。

## 第三方资源

Citizen 的原始编译样式及资源采集于 2026-11-29。来源、许可证和对应源代码链接见 [THIRD-PARTY.md](THIRD-PARTY.md)，完整许可证随 jar 打包在 `META-INF/licenses/citizen/`。
