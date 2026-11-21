# 内容来源与双语整理说明

资料整理日期：2026-09-19。

## 基础来源

- 用户指定的中文主页：https://geot.bnu.edu.cn/Public/htm/news/5/304.html
- 同一资料页的英文主页：https://geot.bnu.edu.cn/Public/htm/news/5/886.html
- 布局参考：https://gis-zhangzhen.github.io/

页面为独立制作，沿用参考网站清晰的学术信息结构，未复制其代码和个人资料。

中文主页用于确定最新资料范围、项目编号与日期、论文列表、作者角色和学生记录。英文主页用于核对研究领域、课程名称、教育经历、论文译名及历史职务。两处内容并非完全同步。

## 处理过的差异

- 英文简介正文仍使用 Associate Professor，但同页履历及中文主页均列明 2024 年 8 月起任 Professor，因此本站采用 Professor。
- School of Natural Resources 和 Faculty of Geographical Science 采用英文论文作者单位中的表述。页面展示职务按本人要求精简为 Professor / 教授。
- 2013–2016 年职务使用本人学校英文履历中的 Assistant Professor，对应中文主页的“讲师”。
- 2019 年北京市自然科学基金项目在英文页写到 2020 年，中文页写到 2021 年；本站采用中文页日期。2013 年项目编号同样采用中文页的 2013-C-03。
- 英文页的部分中文论文存在重复、年份和期刊信息错位。本站以中文条目保持 39 条记录范围，并修正能够根据原中文资料明确对应的重复与错位。
- 原网页中的 2027 年论文、2027–2031 年项目及 `47(X)` 等未明确卷期予以保留，未宣称已经发表或已经启动。建议后续用最终书目更新。
- 中文论文英文题名优先取自学校英文主页，并作必要语法及明显拼写调整。英文主页缺失的 4 条论文按中文原文译写；这些译名不是经过出版社逐篇核实的正式英文题名。各条保留中文引文以便核对。
- 项目、奖项和知识产权名称为按原资料整理的英文译写，不保证属于机构注册或发布的正式英文名称。
- 学生英文姓名优先采用论文中已有的拼写；其余采用常规拼音转写。个人偏好的英文拼写可能不同，可切换到中文页面核对原始姓名与共同指导说明。日期为入学年级，不据此判断是否毕业。

## 已核实的学术链接

ORCID `0000-0003-4902-716X` 对应论文作者 Qingxu Huang、邮箱 qxhuang [at] bnu.edu.cn 及北京师范大学单位，来源：

- https://www.nature.com/articles/s41467-023-40908-4
- https://journals.sagepub.com/doi/10.1177/2754124X261439425

新增代表论文链接来源：

- https://www.nature.com/articles/s42949-025-00251-7
- https://www.nature.com/articles/s41467-023-40908-4
- https://agupubs.onlinelibrary.wiley.com/doi/abs/10.1029/2021EF002062
- https://pubs.acs.org/doi/10.1021/acs.est.5c17915
- https://www.tandfonline.com/doi/pdf/10.1080/15481603.2024.2351262

其他 DOI 从学校主页明示的书目复制。本站保留学校页所列作者名单与身份，不因搜索摘要省略作者而改动作者列表。

ResearchGate 与 Google Scholar 链接已于 2026-10-08 核对并添加；其他账号及下载资源未作推测。

## 双语版本与后续维护

本站将两种语言集中保存在 `data/content.json`，由同一个模板生成英文和中文各八个页面。语言切换保持当前页面和栏目位置。英文文献在中文页保留原始英文题名，中文文献则分别显示中文题名与整理后的英文译名。

浏览器编辑器 `editor.html` 可以维护全部双语字段、增加或移除条目、更换照片、以及向现有页面添加自定义栏目。编辑器只处理本机内容，不连接 GitHub；导出的 ZIP 包需由本人上传发布。编辑器没有自动翻译功能，新增内容的英文与中文须分别维护。

## 交付验证

已检查十六个页面的本地链接、锚点、双语数据一致性及打包资源。已通过浏览器实际验证新增、复制、排序、移除、撤销、草稿恢复、备份导入、预览和 ZIP 下载；下载包中的新增资料与生成页面相符。正式交付包不含测试条目。

自动测试浏览器的 URL 安全策略不允许访问 `file://`，因此无法直接实测“双击本地文件打开”。网站包不依赖在线字体、CDN 或运行时资料请求，已完成资源完整性和 Windows ZIP 解压读取检查。

## 2026-10-08 修改

- 按本人要求简化中英文页面：移除装饰性页眉、重复说明、左侧研究标签、首页精选论文区及自我介绍首句，职务仅显示 Professor / 教授。完整论文目录保留。
- 研究简介使用本人提供的英文文本，并同步中文。邮箱统一以 `[at]` 显示。
- ResearchGate：https://www.researchgate.net/profile/Qingxu-Huang ，姓名、学校及研究领域与本人一致。
- Google Scholar：https://scholar.google.com/citations?user=uOxCebIAAAAJ ，个人资料为 Qingxu Huang / Beijing Normal University，首页链接指向本人提供的学校资料页。
- 课程英文名称已改为 Literature Reading and Academic Writing。
- 根据本人对在读名单的说明，按 2023 级及以后设置博士在读状态，并显示 Ph.D. candidate。更早的记录保留为未标注状态，不据此推断毕业年份。
- 内容编辑器同步新增学术主页链接及学生在读状态，移除失效的首页精选论文选项。原版 ZIP 保留，新版另行打包。

## 2026-11-20 调研与数据资源更新

- 基础版本：用户桌面 Personal Homepage/20261008。原始已有内容保持不变，包括 141 篇论文和 20 项学生培养成果。
- 调研地点、月份由用户提供：2026 年 8 月宁夏石嘴山、2025 年 7 月甘肃民勤。没有实际站点坐标，因此地图采用市／县级示意点，保留“位置示意”标识。石嘴山约 38.98°N、106.39°E；民勤约 38.624°N、103.094°E。参考：[石嘴山](https://mapcarta.com/36994790)、[民勤县](https://en.wikipedia.org/wiki/Minqin_County)。日期没有推定为某一天；两次调研互不连线。
- 视频按用户要求留空。
- 数据资源为用户指定的 [Spatially-Differentiated-Conservation-Strategies](https://github.com/q22huang/Spatially-Differentiated-Conservation-Strategies)。简介、Shapefile 格式、30 弧秒分辨率和关联论文题名依据仓库 README 整理。2026 是该 README 标注的更新年份。仓库未提供的数据 DOI、期刊卷期、版本号和使用许可未补造。
- 地图使用 [Leaflet 1.9.4](https://leafletjs.com/reference-1.9.4.html)；脚本和 CSS 下载时核对官方 SHA-256。许可随包保留。地图底图请求遵循 [OpenStreetMap 瓦片使用政策](https://operations.osmfoundation.org/policies/tiles/)，保留可见署名，不下载离线瓦片。


### 师大云盘视频补充

2026-11-20 根据用户提供的 https://pan.bnu.edu.cn/l/X1aXyq 检查分享页：可直接打开，未设置有效期；文件为宁夏调研视频，页面显示约 1.5 GB，超过 500.00 MB 预览上限，暂仅支持下载。主页采用外部下载入口，不生成内嵌播放器。视频关联已有的 2026 年 8 月石嘴山行程，日期沿用用户提供的月份，未根据文件名推定具体拍摄日。


用户随后补充可观看版本 https://pan.bnu.edu.cn/l/B1xgu0 。2026-11-20 浏览器实测：文件名包含 480p，大小显示为 293.4 MB，总时长约 9:27；可直接进入播放器并成功播放。主页改为“在线观看（480p）”和“高清下载（约 1.5 GB）”两个链接，均沿用用户提供的分享地址。

## 2018—2026 调研档案补充（2026-11-20）

以最近交付的双版本视频网站包为基础继续修改。九次调研的起止日期、地点、视频链接和五张截图均由用户提供；2025 年 7 月的临时信息由 2025-08-25 至 2025-08-31 的最新信息替换。未补造每天的访问日期或实际交通轨迹。

### 地点整理与坐标

- 2022 年逐一录入原表的 13 个县、市、区。
- 2021、2020、2019 年的村庄、县城、市政府、商铺及景区按市县汇总为示意点，全部名称保留在站点说明中。2021 年图片中的地点读作“趄坡村”和“小饮马泉村”。英文村名按拼音整理，可后续调整。
- 2018 年原表中的“平阳镇、阜平县、东下关镇”合并为阜平县示意点；大同“古城区、云冈区、矿区、南郊区”按原文保留并合并为市级示意点；沙城镇、沙营村、官厅镇、东花园镇合并为怀来县示意点。“合计”行不作为地点。原表行政区名称保留，不宣称是现行区划。
- 沙营村所属怀来县参考：[中国城市报，2022-05-30](https://paper.people.com.cn/zgcsbwap/html/2022-05/30/content_25920514.htm)。趄坡村、小饮马泉村名称与[蔚县行政区划资料](https://xzqh.org/show/china/2021/13/130726.html)对照。
- 43 个不同代表位置用于 60 个跨年度行程点。坐标来自 OpenStreetMap 的行政区或城镇代表点，优先使用城市节点；统一保留四位小数，仍全部标注“位置示意”。未将村名的模糊匹配结果作为实测坐标。
- 仅在准备本次档案时按 [Nominatim 使用政策](https://operations.osmfoundation.org/policies/nominatim/)进行一次性、单线程、间隔至少 1.2 秒的查询并缓存；网站不包含自动地理编码服务。开放地图数据署名为 © OpenStreetMap contributors，遵循 [ODbL](https://www.openstreetmap.org/copyright)。

### 新增数据资源

- [DAPAP](https://github.com/q22huang/DAPAP)：依据仓库 README 和文件清单整理 2000—2035 年 PM2.5 归因死亡数据说明，包含 Excel 与 Jupyter Notebook。关联论文的数据可用性声明明确链接该仓库：[Nature Communications](https://www.nature.com/articles/s41467-023-40908-4)。2023 为已核实的仓库更新年份；论文 DOI 仅放在论文链接中，未误作数据 DOI。
- [virtual-flow](https://github.com/q22huang/virtual-flow)：依据 Readme.txt 和文件名整理多区域投入产出表、区域及部门转移矩阵，格式为 MAT 与 XLSX。2023 为仓库建立及 README 所述研究年份。没有根据相似论文题名推定正式发表引文、数据时间范围、空间分辨率或数据 DOI。
- 两个新仓库未明确提供的数据许可、完整引用等字段留空，以发布仓库为准。

### 视频

新增六个视频记录，关联对应调研；2026 年已有记录保留两个版本。2020、2018 年无视频，页面显示“暂无视频”。2025 年分享页只支持下载，2024 年检查时尚在转码，其余新链接可见播放器。详见 FIELDWORK-GUIDE.md。分享网页使用外部链接，不生成未经平台支持的内嵌播放器。

### 示意位置来源表

| 地区 | 纬度 | 经度 | 来源 |
| --- | --- | --- | --- |
| 宁夏回族自治区石嘴山市 | 38.9869 | 106.3772 | [OpenStreetMap](https://www.openstreetmap.org/relation/3307098) |
| 宁夏回族自治区中卫市中宁县 | 37.4915 | 105.6746 | [OpenStreetMap](https://www.openstreetmap.org/node/3628168980) |
| 山西省太原市清徐县 | 37.605 | 112.3538 | [OpenStreetMap](https://www.openstreetmap.org/node/5237832716) |
| 山东省济宁市金乡县 | 35.0745 | 116.3142 | [OpenStreetMap](https://www.openstreetmap.org/relation/3286950) |
| 甘肃省武威市民勤县 | 38.6268 | 103.0949 | [OpenStreetMap](https://www.openstreetmap.org/node/244081210) |
| 河北省邯郸市曲周县 | 36.7699 | 114.9585 | [OpenStreetMap](https://www.openstreetmap.org/relation/5674431) |
| 河北省保定市阜平县 | 38.8477 | 114.1924 | [OpenStreetMap](https://www.openstreetmap.org/relation/3442994) |
| 河北省保定市定兴县 | 39.2652 | 115.7975 | [OpenStreetMap](https://www.openstreetmap.org/relation/3560171) |
| 河北省保定市顺平县 | 38.8364 | 115.1276 | [OpenStreetMap](https://www.openstreetmap.org/relation/5674889) |
| 河北省保定市涞源县 | 39.3581 | 114.6872 | [OpenStreetMap](https://www.openstreetmap.org/relation/3551845) |
| 山西省忻州市繁峙县 | 39.1881 | 113.2586 | [OpenStreetMap](https://www.openstreetmap.org/node/1697430705) |
| 山西省忻州市代县 | 39.067 | 112.9547 | [OpenStreetMap](https://www.openstreetmap.org/node/3699463597) |
| 山西省忻州市原平市 | 38.7304 | 112.7044 | [OpenStreetMap](https://www.openstreetmap.org/relation/3008568) |
| 山西省朔州市山阴县 | 39.5258 | 112.8098 | [OpenStreetMap](https://www.openstreetmap.org/node/3699463601) |
| 山西省朔州市应县 | 39.5641 | 113.182 | [OpenStreetMap](https://www.openstreetmap.org/relation/3226538) |
| 山西省朔州市怀仁市 | 39.8179 | 113.1259 | [OpenStreetMap](https://www.openstreetmap.org/node/3699463600) |
| 山西省大同市灵丘县 | 39.4406 | 114.2282 | [OpenStreetMap](https://www.openstreetmap.org/node/2419708438) |
| 内蒙古自治区乌兰察布市丰镇市 | 40.4346 | 113.1571 | [OpenStreetMap](https://www.openstreetmap.org/node/244079533) |
| 内蒙古自治区乌兰察布市兴和县 | 40.8692 | 113.8275 | [OpenStreetMap](https://www.openstreetmap.org/relation/2752975) |
| 河北省张家口市崇礼区 | 40.9705 | 115.2767 | [OpenStreetMap](https://www.openstreetmap.org/node/2417978287) |
| 河北省张家口市区 | 40.8171 | 114.8783 | [OpenStreetMap](https://www.openstreetmap.org/relation/3295555) |
| 河北省张家口市怀来县 | 40.4136 | 115.5115 | [OpenStreetMap](https://www.openstreetmap.org/node/3968286788) |
| 河北省张家口市怀安县 | 40.6735 | 114.3799 | [OpenStreetMap](https://www.openstreetmap.org/node/5031882010) |
| 河北省张家口市阳原县 | 40.1025 | 114.1438 | [OpenStreetMap](https://www.openstreetmap.org/node/3699463608) |
| 河北省张家口市蔚县 | 39.8352 | 114.57 | [OpenStreetMap](https://www.openstreetmap.org/node/3699463607) |
| 山西省朔州市 | 39.3306 | 112.4262 | [OpenStreetMap](https://www.openstreetmap.org/node/244082706) |
| 山西省大同市 | 40.0923 | 113.2953 | [OpenStreetMap](https://www.openstreetmap.org/relation/3008552) |
| 山西省大同市浑源县 | 39.6983 | 113.691 | [OpenStreetMap](https://www.openstreetmap.org/node/244080673) |
| 山西省大同市左云县 | 40.0128 | 112.6995 | [OpenStreetMap](https://www.openstreetmap.org/relation/3230507) |
| 山西省大同市云州区（原大同县） | 40.0405 | 113.6057 | [OpenStreetMap](https://www.openstreetmap.org/node/6665871527) |
| 山西省大同市阳高县 | 40.3598 | 113.7439 | [OpenStreetMap](https://www.openstreetmap.org/node/1597596270) |
| 山西省大同市广灵县城 | 39.7638 | 114.2732 | [OpenStreetMap](https://www.openstreetmap.org/node/3699463606) |
| 河北省张家口市张北县 | 41.1482 | 114.7163 | [OpenStreetMap](https://www.openstreetmap.org/node/2511292494) |
| 河北省张家口市尚义县 | 41.0748 | 113.9624 | [OpenStreetMap](https://www.openstreetmap.org/node/244081660) |
| 河北省张家口市宣化区（原宣化县） | 40.6067 | 115.0722 | [OpenStreetMap](https://www.openstreetmap.org/relation/5659835) |
| 河北省张家口市涿鹿县 | 40.3812 | 115.1905 | [OpenStreetMap](https://www.openstreetmap.org/node/244082509) |
| 河北省保定市容城县 | 39.0452 | 115.8573 | [OpenStreetMap](https://www.openstreetmap.org/relation/4820132) |
| 河北省保定市安新县 | 38.9286 | 115.9309 | [OpenStreetMap](https://www.openstreetmap.org/node/3471532068) |
| 河北省保定市清苑区 | 38.7667 | 115.4833 | [OpenStreetMap](https://www.openstreetmap.org/node/244081532) |
| 河北省保定市望都县 | 38.7057 | 115.1445 | [OpenStreetMap](https://www.openstreetmap.org/relation/5674890) |
| 河北省保定市莲池区 | 38.8826 | 115.4909 | [OpenStreetMap](https://www.openstreetmap.org/node/13695231926) |
| 河北省张家口市桥东区 | 40.7871 | 114.8879 | [OpenStreetMap](https://www.openstreetmap.org/node/6416740286) |
| 北京市延庆区康庄镇 | 40.3814 | 115.8941 | [OpenStreetMap](https://www.openstreetmap.org/relation/20602752) |

## 行程与视频文案统一（2026-11-20）

行程及视频标题统一为年份、栏目名称和市级地区。县级市、县、区、乡镇保留在访问地点详情，标题采用所属地级市；直辖市采用市名。行程介绍统一列出按省级地区归组的城市，视频介绍统一列出原有调研日期和影像记录。视频完整日期写入介绍后，清空原先单独显示月份的日期字段，避免跨月行程只显示其中一个月份。地点坐标、原始起止日期、视频与数据链接保持原值。名称及说明仍可通过编辑器维护。
