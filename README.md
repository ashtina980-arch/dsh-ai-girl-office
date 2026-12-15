# AI娘事务所 · AI Girl Office

[English](README.en.md) · 晴风 · v1.1.0 · DeepSeek Harness Web

在深海鲸宫写代码，在王家藏书邸读长文。给每个工作区挑一个场景，或让左右两位成员跟着模型一起换班。

![从左上到右下：深海鲸宫、晶窟圣殿、王家藏书邸、星铃魔法学园](docs/gallery.webp)

*使用插件内的原景与默认立绘合成展示，不是会话截图。*

| 模型家族 | 成员 | 原景 | 备选场景 |
| --- | --- | --- | --- |
| DeepSeek | 大小鱼 | 深海鲸宫 | 鲸影回廊、 水母花园 |
| GPT | 白龙 | 晶窟圣殿 | 雪夜炉台、冬堡前庭 |
| Claude | 大小克劳德 | 王家藏书邸 | 炉火书房、彩窗长阶 |
| Gemini | 猫猫 | 星铃魔法学园 | 月下观星台、紫藤钟楼 |

## 安装与使用

适用 DSH `^0.3.0-rc.2`。请先停用旧版事务所、深海女仆工坊及其他接管整页的皮肤，避免样式冲突。无需额外美化补丁。已包含运行文件，不需要构建。

```sh
dsh plugin add https://github.com/ashtina980-arch/dsh-ai-girl-office/releases/download/v1.1.0/dsh-ai-girl-office-1.1.0.tgz
```

也可下载 [Release](https://github.com/ashtina980-arch/dsh-ai-girl-office/releases/tag/v1.1.0) 的安装包，在下载目录运行 `dsh plugin add ./dsh-ai-girl-office-1.1.0.tgz`。按 DSH 提示启用并刷新页面。

1. 点侧栏顶部的「事务所」。默认跟随模型；也可以选择工作区绑定或手动固定。未识别的模型会使用回退主题。
2. 在「编辑皮肤」选择要调整的主题，再从三张场景中选一张。编辑非当前主题时，切换到它才会看到效果。
3. 左右立绘可以分别替换或恢复默认。支持 PNG、WebP、JPEG，单张不超过 20 MB，推荐透明 PNG。窄屏下会隐藏部分立绘。

**本地数据：**设置及绑定保存在当前浏览器的 localStorage，自定义立绘保存在 IndexedDB。清除网站数据可能丢失这些设置。本版从 DSH 模型选择状态或页面选择器读取模型，不再请求额外的会话状态接口。模型名称仅用于匹配，不提供模型服务。

## 作者与许可

晴风基于 Small-tailqwq 的[深海女仆工坊](https://github.com/small-tailqwq/dsh-deep-whale/tree/main/maid-atelier)改作，加入四套像素桌面、双立绘联动及事务所面板。鲸鱼娘创作链：[上善](https://www.pixiv.net/users/62155430) → [ZipZipPipe](https://www.pixiv.net/users/18604994) → Small-tailqwq。完整署名、素材来源与修改说明见 [NOTICE](NOTICE)。

代码使用 [MIT](LICENSE)。**美术并非 MIT**：包括预览、内嵌与转换版本，按 [CC BY-NC-SA 4.0](LICENSE-ARTWORK) 署名、非商业性使用、相同方式共享。请保留完整署名链并标明修改。

## 特别致谢

从第一张立绘到这本手册，感谢三位 AI 伙伴陪我们一起搭起了这间事务所。
- 🐉 GPT 6.3 Astra — 绘图与插件搭建主力。
- 🐱 Gemini 4 HY — 方案优化、计划简化、细节补充与创意策划。
- 🐋 DeepSeek V4.1F 1214（小肥鱼） — 开发总结、报告撰写与项目文档整理。
