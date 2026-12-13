# 凌晨两点 · 南京总统府

[![月色下的门楼，Blender Cycles 渲染](docs/img/share.jpg)](https://yxl-lab.github.io/nanjing-2am/)

**[进入独立网站](https://yxl-lab.github.io/nanjing-2am/)　·　[放映正片](https://yxl-lab.github.io/nanjing-2am/film.html)　·　[府院导览](https://yxl-lab.github.io/nanjing-2am/atlas.html)　·　[镜头档案](https://yxl-lab.github.io/nanjing-2am/shots.html)　·　[下载 V3.0](https://github.com/yxl-lab/nanjing-2am/releases/tag/v3.0.0)**

1949 年 4 月，南京。一名营长在总统府文书局的乱纸堆里，捡起一份嘉奖令。纸上写了什么，让在场的人笑了起来？

《凌晨两点》用两分钟的空镜、物件与环境声，从这阵笑声倒回撤离的清晨。镜头越过长江，推开铁门，循着一份公文的去向，走进子超楼。

## 完整三维版 V3.0

| 项目 | 规格 |
| --- | --- |
| 成片 | 120 秒，1920 × 1080，24 fps，普通话旁白，中文字幕，48 kHz 立体声 |
| 画面 | 34 个独立场景，2,880 帧，Blender Cycles 逐帧渲染，宽银幕画幅 1920 × 816 |
| 可编辑源文件 | Blender 5.3.1，含院区总模、34 个镜头、三维时间线和视频序列编辑工程 |
| 资料 | 六张三维摄影、六幅概念画、同机位白模、旁白、字幕、乐谱与拟音事件、考证笔记 |

网页视频使用原始成片的轻量转码。发行页的 MP4 与完成版母片逐字节一致。工程副本清理了本机路径，保留了各镜的几何、材质、相机和动画。网站可对照[铁门打开](https://yxl-lab.github.io/nanjing-2am/shots.html?shot=21)和[台钟走时](https://yxl-lab.github.io/nanjing-2am/shots.html?shot=27)的白模与渲染。

## 获取完整工程

大型文件随 [GitHub Release](https://github.com/yxl-lab/nanjing-2am/releases/tag/v3.0.0) 分发。GitHub 的 Source code 压缩包只含仓库内容。只想看影片，可以[直接下载原片](https://github.com/yxl-lab/nanjing-2am/releases/download/v3.0.0/nanjing-2am-v3.mp4)。

在本仓库根目录使用 Python 3.9 或更新版本，无需第三方包。完整下载约 3.19 GB，建议预留 5 GB 空间。工具按清单校验 SHA-256，依次解压到同一目录，保留已有的不同内容文件并报告冲突。

```sh
python3 tools/fetch.py --list
python3 tools/fetch.py --out Nanjing-2am-V3
```

只下载场景和声音可加 `--part scenes`，仅下载影片用 `--part film`。手动下载时把下列文件放在同一目录中，合并解压出现的同名文件夹并保留子目录结构。

| 文件 | 用途 |
| --- | --- |
| [blender-projects.zip](https://github.com/yxl-lab/nanjing-2am/releases/download/v3.0.0/blender-projects.zip) | 37 个 Blender 工程与工程校验清单 |
| [audio-and-art.zip](https://github.com/yxl-lab/nanjing-2am/releases/download/v3.0.0/audio-and-art.zip) | 声音、剧照、白模、美术、文档和离线放映页 |
| [01–08](https://github.com/yxl-lab/nanjing-2am/releases/download/v3.0.0/frames-01-08.zip)　[09–17](https://github.com/yxl-lab/nanjing-2am/releases/download/v3.0.0/frames-09-17.zip)　[18–26](https://github.com/yxl-lab/nanjing-2am/releases/download/v3.0.0/frames-18-26.zip)　[27–34](https://github.com/yxl-lab/nanjing-2am/releases/download/v3.0.0/frames-27-34.zip) | 四份独立的原始剪辑序列 |
| [SHA256SUMS.txt](SHA256SUMS.txt)　[manifest.json](manifest.json) | 校验值、文件长度 |

解压后打开「从这里开始.md」。单镜摄影从「镜头工程」开始。浏览整座院子，可在「南京总统府·院区模型.blend」中跳到第 113–129 帧。检查三维时间线用「三维镜头总控.blend」，复看和重剪原片用「凌晨两点·剪辑.blend」。重渲设置见 [render_settings.py](tools/render_settings.py)。部分低照度画面可能出现采样噪声，细密的枝叶和反光有轻微闪动。

## 史料与使用范围

[史料室](research/README.md)　·　[解说词](research/旁白稿.md)　·　[摄影记录](research/逐镜摄影记录.md)　·　[中轴与院区范围](research/原版院区复原范围及引文.md)

依据地方史、建筑研究与公开影像重构。完整指影片与可编辑工程齐备。模型重点呈现院区外景和子超楼部分房间，院界、室内陈设、光照及道具包含推定。旁白为合成语音，历史人物的行动由声音与空间交代。

## 网站开发

独立静态网站在 [docs](docs/) 下，由 GitHub Pages 从 main 分支的 /docs 发布。使用支持 HTTP Range 的静态服务器可本地预览和跳转章节。无需构建、外部 API 或追踪脚本。

```sh
npx --yes http-server docs -p 8080 -c-1
```

网站与工具代码采用 [MIT](LICENSE)。可授权的原创场景、影片和文字按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans) 提供。美术概念画、字库、政府资料、声音与第三方素材的来源和例外见 [CREDITS](CREDITS.md)。
