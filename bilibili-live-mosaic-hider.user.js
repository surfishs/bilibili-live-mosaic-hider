// ==UserScript==
// @name         隐藏Bilibili直播马赛克遮罩
// @namespace    https://github.com/surfishs/bilibili-live-mosaic-hider
// @version      1.1.0
// @description  隐藏Bilibili直播某些分区会自带的马赛克遮罩, 如无畏契约, apex, mc...
// @author       Yiero
// @contributor  Surfish (备份维护)
// @license      GPL-3.0-only
// @grant        GM_addStyle
// @match        https://live.bilibili.com/*
// @homepageURL  https://github.com/surfishs/bilibili-live-mosaic-hider
// @supportURL   https://github.com/surfishs/bilibili-live-mosaic-hider/issues
// @downloadURL  https://raw.githubusercontent.com/surfishs/bilibili-live-mosaic-hider/main/bilibili-live-mosaic-hider.user.js
// @updateURL    https://raw.githubusercontent.com/surfishs/bilibili-live-mosaic-hider/main/bilibili-live-mosaic-hider.user.js
// ==/UserScript==

// ---------------------------------备份说明----------------------------------------

/*
《隐藏Bilibili直播马赛克遮罩》v1.1.0 的备份仓库。
原作者：Yiero
原发布页：https://greasyfork.org/zh-CN/scripts/504110
备份维护：Surfish (https://github.com/surfishs)
本文件保留原作者署名，按 GPL-3.0-only 发布，详见仓库 LICENSE。
脚本功能未改动，仅更新了元数据中的命名空间、维护者和更新地址。
*/

// ---------------------------------更新日志----------------------------------------

/* 
1.1.0:
    现在"Bilibili直播"的标识也会被隐藏. 
1.0.0:
    屏蔽直播分区自带的马赛克遮罩, 比如apex分区, 虚拟apex分区, 无畏契约分区, 我的世界分区等...
*/

// ---------------------------------主函数----------------------------------------
;(() => {
    GM_addStyle(
        `#web-player-module-area-mask-panel, .web-player-icon-roomStatus {
            z-index: -1 !important;
        }`
    )
})();
