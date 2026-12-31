# VS44 Studio · 来源与使用范围 / Sources and scope

[使用与发布范围 / Terms](VS44-TERMS.md) · [改进与代码贡献 / Contribute](CONTRIBUTING.md)


Studio 包含核心、编辑器、靶场和步兵适配数据。原作、适配包和原生载具由玩家通过 Steam 单独订阅。  
Studio includes the core, editor, range and infantry data. Original Workshop content, adapters and native vehicles are separate Steam subscriptions.

## 内容来自哪里 / Content sources

| 内容 / Item | 作者交付 / Author delivers | 玩家准备 / Player needs |
|---|---|---|
| 原生载具 / Native vehicle | `VS44.pack.txt`，来源为 `self`，附自有或获授权的 RFC / Manifest with source `self` and original or authorized RFCs | 下载并启用该包 / Download and enable that pack |
| 独立适配 / Add-on | 仅 `VS44.pack.txt`，标明一个原工坊物品的数字 ID、版本摘要，说明中列出作者和原作链接 / Manifest only, with one original item ID and source digests. Credit and link the original in the description | 下载并启用原包与配套适配包 / Download and enable the original and its matching add-on |
| 参数规则 / Rules | 仅 `VS44.rules.txt` / Manifest only | 先安装匹配的车型和弹药 / Install matching vehicle and ammunition data first |

同一原物品内的多个车型可一起适配。不同原物品请分别导出。请勿重复绑定同一车型。原件更新后先复核版本，退出游戏再扫描并同步合集。  
One add-on can cover multiple vehicles in the same original item. Export separate add-ons for different originals. Avoid binding the same vehicle twice. After a source update, check the version, close the game, rescan and sync.

## 留在本机 / Keep local

- 订阅下载由 Steam 管理。不要把订阅原件、生成的 RFC、模型缓存、安装记录、草稿、个人环境或备份放入适配包。  
  Manage subscriptions in Steam. Exclude original downloads, generated RFCs, mesh caches, receipts, drafts, local environments and backups from add-ons.
- 逐项核对资源、声音、皮肤、图标、说明和封面的来源与授权范围。发布前保留记录。  
  Check provenance and permissions for each asset, sound, skin, icon, description and cover. Retain records before distribution.

[安装与卸载 / Setup and removal](index.html#zh/install) · [环境 / Dependencies](index.html#zh/install) · [组件声明 / Notices](THIRD-PARTY.txt) · [作者指南 / Creator guide](index.html#zh/creators)


Optional Workshop originals / 可选工坊原作

- [LeMieux's Gore 2](https://steamcommunity.com/sharedfiles/filedetails/?id=3103402699) — GalaxyHighMarshal & LeMew
  启用肢解适配须加载原作。菜单图、部件网格、材质与血液纹理由游戏从原作读取。
  The adapter needs the loaded original for its menu image, meshes, materials and blood texture.
- [The WW2 Collection](https://steamcommunity.com/sharedfiles/filedetails/?id=1418651185) — Mellamomellamo and contributors / 完整署名见原作页面
  步兵装备需原作。VS44 提供武器名称映射、编制和参数表，模型与声音由原作提供。
  The original supplies weapons and sounds. VS44 includes equipment mappings, squad settings and tuning data.
- [WW2 Skins](https://steamcommunity.com/sharedfiles/filedetails/?id=3302243805) / [IJA Southern Army](https://steamcommunity.com/sharedfiles/filedetails/?id=3701025312) — authors listed on each Workshop page / 作者见各原作页面
  换肤须加载对应原包，VS44 读取当前角色的网格和材质。
  Skin integration requires the matching pack and uses the current character mesh and materials.
- [Minimap Blip Scaler](https://steamcommunity.com/sharedfiles/filedetails/?id=3486745156) — authors listed on the Workshop page / 作者见原作页面
  图标缩放由原作提供。VS44 的战术符号可单独使用。
  The optional mod provides scaling. VS44 tactical symbols work independently.

Implementation references / 实现参考

- [Vehicle Combat Overhaul](https://steamcommunity.com/sharedfiles/filedetails/?id=3794033690) — jellobeans
  早期击毁处理曾参考 Vehicle Overkill Detonation 的调用顺序。524 重写了击毁处理，残骸爆炸由游戏调度。旧模块的 vco_ 名称仍可读取。
  Earlier builds used a destruction sequence based on Vehicle Overkill Detonation. Version 524 delegates wreck explosion timing to Ravenfield and retains support for legacy vco_ names.


### 自动建议与弹药来源 / Suggestions and ammunition sources

同模型建议使用 VS44 已核对的分区标注和模块坐标，按网格指纹匹配。未匹配的模块按模型估算，需人工核对。原车模型和贴图仍需从原作者处下载。
Studio reuses reviewed VS44 face labels and module positions when mesh fingerprints match. Check any estimated boxes manually. The original vehicle and textures still come from their creator.

弹药表格式及已按弹药卡标定的数值取自《战争雷霆》（War Thunder）。从原包读取的初速、未标定的占位值和玩家手填数据另计。
The ammunition table format and values calibrated from ammo cards come from War Thunder. This attribution excludes speeds read from the original mod, uncalibrated placeholders and player edits.
