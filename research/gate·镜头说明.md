# 《凌晨两点》门楼、大堂与东廊

十个镜头各有独立的 Blender Cycles 工程，时间线均从第 1 帧开始，按每秒 24 帧设计。每个工程都保留可编辑的建筑、灯光、摄影机和动画。镜头表中的位移采用摄影机首末位置的直线距离。

| 镜号 | 画面 | 帧数 | 摄影机位移 | 焦点变化 |
|---|---|---:|---:|---:|
| 01 | 夜入府院 | 93 | 6.11 m | 41 → 37 m |
| 04 | 凌晨两点 | 98 | 3.77 m | 3.92 → 10.14 m |
| 08 | 撤岗 | 96 | 6.27 m | 42 → 34 m |
| 10 | 旧日大堂 | 70 | 6.65 m | 34 → 30 m |
| 19 | 三扇铁门 | 77 | 10.81 m | 32 → 23 m |
| 20 | 门额 | 46 | 3.85 m | 15 → 12.46 m |
| 22 | 穿过大堂 | 60 | 13.47 m | 30 → 17 m |
| 23 | 穿堂 | 46 | 7.33 m | 3.14 → 8.74 m |
| 32 | 天亮 | 145 | 24.23 m | 25 → 43 m |
| 33 | 四月二十五 | 113 | 4.88 m | 7.04 → 29.88 m |

## 史料与美术判断

府门取宽 26.8 米、主体高 14 米、进深 5.5 米。临街三个半圆券，院内三个方形出口。门前的两处敞棚、小屋和石狮取自[约 1948 年的正面照片](https://commons.wikimedia.org/wiki/File:Presidential_Office_Building,_Nanking.jpg)。八根柱和门额沿用第一版重新绘制的立体构件。门楼尺度、结构与沿革可参阅[南京地方志](https://dfz.nanjing.gov.cn/gzdt/202511/t20251117_5691522.html)和[刘小宁《中西合璧的总统府建筑群》](https://www.jssy.org.cn/upload/1/cms/content/editor/1730789663222.pdf#page=46)。

据南京总统府景区原《大堂》介绍，国民政府改建时曾在大堂正中横梁悬挂“天下为公”匾额。匾额亦见[江苏省政协的纪念文章](https://www.jszx.gov.cn/zsfy/lsqk/200606/t20060615_11265.html)。模型中的四字用霞鹜文楷排出后转为网格，书迹、匾色和雕饰未经原物测绘。

[南京市地方志工作办公室](https://dfz.nanjing.gov.cn/gzdt/202404/t20240424_4215576.html)记述了 1949 年 4 月 24 日凌晨的入府经过。根据[中央人民广播电台的访谈](https://china.cnr.cn/ygxw/201107/t20110714_508229614.shtml)，第 32 镜用一面无图案的红旗。旗幅约 3.87 × 2.04 米，尺寸、系挂和风向为镜头设计。75 组形态键推动布面网格，褶皱由系绳一侧向自由边传递。

大堂内的视线延伸、东廊布局、窗格、灯具、门扇五金和植物位置按各镜头分别搭建。暖灯、月色、积水、散页分布和院内花木含艺术推定，不能据此推断当时的气象、供电情况或文件原貌。每个场景优先保证摄影机路径内的建筑与空间关系，侧后方的远景房屋做了简化。

## 制作与材质

画面由立体几何体、灯具、程序天空与实体摄影机共同生成。门扇与第 21 镜近摄工程使用同一套网格。路面的反光来自石板、水膜和灯光。树冠由枝条和离散叶片组成。第 22、23 镜的纸张是带有卷边和风动的网格，表面沿用文书组生成的纸纤维与收发文簿印刷字模。

木石、树皮和金属纹理均采用 Poly Haven 的 CC0 素材，包括 [Bark Platanus](https://polyhaven.com/a/bark_platanus)、[Grass Ground](https://polyhaven.com/a/grass_ground)、[Dark Wood](https://polyhaven.com/a/dark_wood)、[Grey Plaster 02](https://polyhaven.com/a/grey_plaster_02)、[Old Sandstone 02](https://polyhaven.com/a/old_sandstone_02)、[Worn Concrete Floor](https://polyhaven.com/a/worn_concrete_floor)、[Concrete Pavement 03](https://polyhaven.com/a/concrete_pavement_03)、[Worn Asphalt](https://polyhaven.com/a/worn_asphalt)、[Green Metal Rust](https://polyhaven.com/a/green_metal_rust) 及 [Rusty Metal 03](https://polyhaven.com/a/rusty_metal_03)。大堂文字采用 [霞鹜文楷](https://github.com/lxgw/LxgwWenKai)。

工程已用 Blender 5.3.1 重新打开，逐一检查帧数、镜头位移、景深、材质打包状态及外部依赖。
