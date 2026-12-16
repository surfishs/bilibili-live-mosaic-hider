# 隐藏 Bilibili 直播马赛克遮罩（备份）

这是 Tampermonkey 用户脚本《隐藏Bilibili直播马赛克遮罩》**v1.1.0** 的备份仓库，由 **Surfish** 维护。

- **原作者**：Yiero（GreasyFork 用户 [AliubYiero](https://greasyfork.org/zh-CN/users/1053278-aliubyiero)）
- **原发布页**：<https://greasyfork.org/zh-CN/scripts/504110>
- **许可证**：[GPL-3.0-only](LICENSE)，沿用原脚本的许可证
- **备份维护**：Surfish（<https://github.com/surfishs>）

> 本仓库不是原作者的官方仓库。脚本著作权归原作者 Yiero 所有；这里只做备份、署名留存和安装分发。

## 功能

隐藏 Bilibili 直播某些分区自带的马赛克遮罩（如无畏契约、Apex、Minecraft 等），以及播放器里的“Bilibili直播”标识。

脚本只对 `https://live.bilibili.com/*` 生效，通过 `GM_addStyle` 注入一段 CSS，把以下元素的 `z-index` 设为 `-1`：

```css
#web-player-module-area-mask-panel,
.web-player-icon-roomStatus {
    z-index: -1 !important;
}
```

## 安装

1. 在浏览器中安装 [Tampermonkey（篡改猴）](https://www.tampermonkey.net/)。
2. 打开脚本文件：[bilibili-live-mosaic-hider.user.js](./bilibili-live-mosaic-hider.user.js)
   - GitHub Raw 地址：<https://raw.githubusercontent.com/surfishs/bilibili-live-mosaic-hider/main/bilibili-live-mosaic-hider.user.js>
3. 在 Tampermonkey 安装页点击“安装”，然后刷新已打开的 B 站直播间页面。

如果之前已通过 GreasyFork 安装原版，本仓库版本使用新的 `@namespace`，Tampermonkey 会把它视为另一个脚本。同时启用两份只会重复设置同一个 CSS，没有额外作用；建议停用或删除其中一份，避免重复管理。

## 与原件的关系

- 功能代码保持原样，仅调整了用户脚本头部的维护信息：`@namespace`、`@contributor`、`@license`、`@homepageURL`、`@supportURL`、`@downloadURL`、`@updateURL`。
- 原脚本在 GreasyFork 发布页及官方脚本头中标注 GPL-3.0；本备份继续使用 GPL-3.0-only，并保留原作者 Yiero 的署名。
- 原脚本最后更新于 2024-08-30；本备份创建于 2026-12-16。

## 许可证

本项目按 **GNU General Public License v3.0 only** 发布，完整条款见 [LICENSE](LICENSE)。

原脚本：Copyright (C) Yiero。本仓库仅对备份维护信息和文档作出修改。
