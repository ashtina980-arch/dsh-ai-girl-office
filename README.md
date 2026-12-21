<p align="center">
  <a href="docs/cover.webp">
    <img src="docs/cover.webp" alt="AI娘事务所 · DeepSeek Harness 主题插件宣传封面" width="100%" />
  </a>
</p>

# AI娘事务所 · AI Girl Office

[English](README.en.md) · [下载 v1.3.0](https://github.com/ashtina980-arch/dsh-ai-girl-office/releases/tag/v1.3.0) · [版本更新说明](CHANGELOG.md)

## 项目简介

AI娘事务所（AI Girl Office）是一款为 DeepSeek Harness（DSH）制作的像素艺术主题插件，提供六套独立主题、十八张场景背景及十二幅角色立绘。

插件支持根据当前模型自动切换主题，也可以为不同工作区绑定专属主题，或手动固定喜欢的界面风格。

各套主题拥有独立的场景背景、角色立绘、界面材质与配色体系，覆盖对话界面、侧栏、输入区域、设置面板及右侧工具工作区。

## 六套主题实机预览

以下为 v1.3.0 在 DeepSeek Harness 中的实机运行截图，点击任意图片可查看完整原图。六张独立截图存于 `screenshots/` 目录，由 `screenshots.json` 按相同顺序声明供插件市场展示。

<table>
  <tr>
    <td align="center" width="50%">
      <a href="screenshots/01-deepseek.webp"><img src="screenshots/01-deepseek.webp" alt="DeepSeek · 深海鲸宫" width="100%" /></a><br />
      <strong>DeepSeek · 深海鲸宫</strong>
    </td>
    <td align="center" width="50%">
      <a href="screenshots/02-gemini.webp"><img src="screenshots/02-gemini.webp" alt="Gemini · 星铃魔法学园" width="100%" /></a><br />
      <strong>Gemini · 星铃魔法学园</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="screenshots/03-claude.webp"><img src="screenshots/03-claude.webp" alt="Claude · 王家藏书邸" width="100%" /></a><br />
      <strong>Claude · 王家藏书邸</strong>
    </td>
    <td align="center" width="50%">
      <a href="screenshots/04-zhipu.webp"><img src="screenshots/04-zhipu.webp" alt="GLM · 银灰总部" width="100%" /></a><br />
      <strong>GLM · 银灰总部</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="screenshots/05-gpt.webp"><img src="screenshots/05-gpt.webp" alt="GPT · 白龙王城" width="100%" /></a><br />
      <strong>GPT · 白龙王城</strong>
    </td>
    <td align="center" width="50%">
      <a href="screenshots/06-muse.webp"><img src="screenshots/06-muse.webp" alt="Muse · 静林树屋" width="100%" /></a><br />
      <strong>Muse · 静林树屋</strong>
    </td>
  </tr>
</table>

## 主题与场景列表

| 默认对应模型 | 角色 | 主题名称 | 默认场景 | 可选背景 |
| --- | --- | --- | --- | --- |
| DeepSeek | 小肥鱼 | 深海鲸宫 | 深海鲸宫 | 鲸影回廊、水母花园 |
| Gemini | 哈基米 | 星铃魔法学园 | 星铃魔法学园 | 月下观星台、紫藤钟楼 |
| Claude | 克劳德 | 王家藏书邸 | 王家藏书邸 | 炉火书房、彩窗长阶 |
| 智谱 / GLM | 智谱 | 银灰总部 | 原景 | 云际研发廊、白花茶叙厅 |
| GPT | 白龙 | 白龙王城 | 日光长廊 | 晴雪会客厅、苍穹御苑 |
| Muse | 缪斯 | 静林树屋 | 原景 | 圆窗书房、树屋露台 |

## 主要功能

- **六套独立像素主题**：覆盖 DeepSeek、Gemini、Claude、智谱 / GLM、GPT 与 Muse 模型家族。
- **十八张场景背景**：每套主题内置三张高分辨率像素场景，可独立切换。
- **十二幅角色立绘**：每套主题配套左右双立绘，支持按屏幕宽度自动避让或手动隐藏。
- **模型自动识别与主题联动**：跟随当前会话模型自动切换主题与对应角色。
- **自定义模型映射**：支持为指定模型 ID 单独绑定主题，优先级高于模型家族默认规则。
- **工作区主题绑定**：可为不同项目工作区绑定专属主题。
- **手动固定主题**：随时在事务所面板固定任意一套主题。
- **独立背景切换**：在不改变当前自动切换模式的前提下，为任意主题单独更换背景。
- **自定义左右角色立绘**：支持分别上传或重置左右立绘。
- **全局界面美化**：覆盖对话区域、侧栏、输入区域、事务所管理面板及原生窗口三键区域装饰。
- **公共设置页面及控件适配**：通过 DSH 公共设计变量映射，统一适配原生设置页面及使用公共变量的第三方插件设置页面。
- **右侧工具工作区美化**：适配右侧工具栏、标签栏、文件树、预览区与终端外壳，同时隔离终端与代码内容配色。
- **统一像素字体**：优先使用 DSH 像素字体，内置 Fusion Pixel 简体中文 WOFF2 字体作为回退，代码块保持等宽字体。
- **手机、折叠屏手机及平板侧栏适配**：针对不同屏幕尺寸与横竖屏状态优化侧栏与遮罩交互。
- **本地配置与图片存储**：所有配置与自定义立绘均保存在浏览器本地。

## 安装与升级方法

插件声明的 DSH 兼容范围为 `^0.3.0-rc.2`。安装或升级前，请先停用旧版 AI娘事务所、深海女仆工坊或其他整页主题插件，避免多套样式同时生效。安装包已包含全部运行时图片与内置字体，无需自行编译。

**在线安装（推荐）**：在已安装 DSH 的终端中运行：

```bash
dsh plugin add https://github.com/ashtina980-arch/dsh-ai-girl-office/releases/download/v1.3.0/dsh-ai-girl-office-1.3.0.tgz
```

**本地安装包安装**：从 [v1.3.0 Release 页面](https://github.com/ashtina980-arch/dsh-ai-girl-office/releases/tag/v1.3.0) 下载 `.tgz` 文件后，在文件所在目录运行：

```bash
dsh plugin add ./dsh-ai-girl-office-1.3.0.tgz
```

安装完成后，按 DSH 提示启用插件并完整重载页面。展开左侧栏，点击顶部的「事务所」即可打开主题管理面板。

## 主题选择与模型映射

| 使用需求 | 设置方式 |
| --- | --- |
| 切换模型时自动更换主题 | 选择「跟随模型」。可在「模型映射」中为特定模型单独指定主题，优先于模型家族默认匹配。 |
| 切换项目时自动更换主题 | 选择「跟随工作区」，点击「使用当前工作区」或输入工作区名称，并为其绑定主题。 |
| 始终固定使用同一套主题 | 点击面板上方的主题卡片，插件会自动切换为「手动选择」。 |

当模型未匹配或当前工作区尚未绑定时，插件将使用「未匹配时使用」中指定的回退主题。

## 背景及自定义立绘

- **切换背景**：在「场景背景」区域中，通过「编辑皮肤」选定目标主题，再点击对应的场景缩略图。编辑非当前主题不会立即切换主画面，待该主题生效时自动应用。
- **自定义左右立绘**：在「自定义角色立绘」中选择主题，分别上传左侧或右侧立绘，支持 PNG、WebP 与 JPEG（单张不超过 20 MB，推荐使用透明背景 PNG）。左右两侧可单独恢复默认。
- **隐藏立绘**：关闭「显示双立绘」即可仅保留场景背景。在窄屏环境下，插件也会自动隐藏部分立绘以保障阅读区域空间。

## 移动端与平板适配

v1.3.0 已包含针对移动设备的侧栏适配实现：

- **手机竖屏**：为展开的侧栏提供主题背景、像素边框与紧凑单行工具栏，窄屏下隐藏非必要额度信息并优化遮罩层级。
- **折叠屏手机**：根据屏幕宽度与横竖屏状态动态调整侧栏布局，优化横屏收起时的快捷按钮排布与图标显示。
- **平板设备**：区分宽屏固定侧栏与浮动抽屉模式，减少非必要遮罩对聊天区域的遮挡。

> 说明：移动端适配代码已在当前版本中提供，部分机型及横屏使用场景仍待进一步真机验证。

## 数据与隐私

- 主题偏好、模型映射与工作区绑定保存在浏览器的 `localStorage`；自定义立绘保存在 `IndexedDB`。清除站点数据会一并移除上述配置与图片，请自行保留立绘原图。
- 插件仅读取 DSH 的模型选择状态或页面模型选择器用于匹配主题，不请求额外的会话状态接口，不接触对话内容，也不提供模型服务。

## 作者与许可

本项目由 **晴风** 基于 Small-tailqwq 的 [深海女仆工坊](https://github.com/small-tailqwq/dsh-deep-whale/tree/main/maid-atelier) 改编与持续开发。

代码、美术素材与内置字体分别适用独立许可：

- **插件代码**：[MIT License](LICENSE)。
- **美术素材**（含运行时素材、宣传封面、预览截图及内嵌/转换版本）：[CC BY-NC-SA 4.0](LICENSE-ARTWORK)（署名—非商业性使用—相同方式共享）。
- **内置字体**（Fusion Pixel 12px Prop 简体中文）：[SIL Open Font License 1.1](LICENSE-FUSION-PIXEL)，原作者 TakWolf。

鲸鱼娘角色创作与改编署名链：[上善](https://www.pixiv.net/users/62155430) → [ZipZipPipe](https://www.pixiv.net/users/18604994) → Small-tailqwq。完整署名、新增素材来源及修改记录见 [NOTICE](NOTICE)。

## 特别致谢

感谢以下 AI 伙伴在项目开发与文档整理中的协作：

- **GPT-6.3-Astra**：参与核心绘图与插件开发。
- **Gemini 4 Hydrogen**：参与方案设计、流程优化与细节完善。
- **DeepSeek V4.1 Flash 1214**：参与开发总结、技术报告撰写与文档整理。
