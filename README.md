# AI-qskills
自定义的 Skill 工具集合

**所有 Skill 的完善遵从 [record-to-skill 的 SKILL.md](./record-to-skill/SKILL.md)**，通过输入**"完善我的skill"**即可触发，**优化skill，可生成结构文档**



## Skill 分类详解

---

### 📝 内容记录

```mermaid
graph LR
    A[📝 record-router<br/>内容分发] --> B[📦 record-to-skill<br/>创建/完善 Skill]
    A --> C[📝 record-to-hexo-blog<br/>写博客]
    A --> D[🔧 record-to-script-repo<br/>脚本入库]
```

| Skill | 描述 | 触发场景 | 产出示例 |
|-------|------|----------|----------|
| [record-router](./record-router) | 内容分发路由 — 判断内容类型，路由到对应 Skill | "记录这个"、"保存这个" | 路由到博客/Skill/脚本库 |
| [record-to-skill](./record-to-skill) | 创建和完善 Skill | "创建skill"、"完善我的skill" | SKILL.md |
| [record-to-hexo-blog](./record-to-hexo-blog) | 将内容写入 hexo 博客 | "把这个写到博客" | 博客文章 |
| [record-to-script-repo](./record-to-script-repo) | 将脚本分类入库 | "把这个脚本入库" | 脚本放入正确仓库 |

---

### 📁 内容整理

```mermaid
graph LR
    A[📁 organize-code-to-md<br/>整理代码] --> B[qbase/branch.md<br/>产出]
    C[🧪 organize-skill-to-md<br/>生成文档] -.-> A
    D[📋 project-repos-action<br/>整理仓库] -.-> A
```

| Skill                                          | 描述                                    | 触发场景           | 产出示例                                                     |
| ---------------------------------------------- | --------------------------------------- | ------------------ | ------------------------------------------------------------ |
| [organize-skill-to-md](./organize-skill-to-md)       | 整理 Skill 关系/生成图谱                   | "整理 Skill 关系"     |                                                              |
| [project-repos-action](./project-repos-action) | 整理仓库列表为分类文档                  | "整理仓库"         | 项目列表.md                                                  |
| [organize-code-to-md](./organize-code-to-md)   | 整理代码目录结构                        | "帮我理下有关 XXX" | [qbase/branch.md](https://github.com/dvlproad/qbase/blob/main/branch.md) |

---

### 📝 脚本相关

**关系**: 流程链

```mermaid
graph LR
    A[📝 script-specification<br/>创建脚本] --> B[📦 script-to-homebrew<br/>发布] --> C[🔧 script-qtool<br/>使用] --> D[🧪 script-test-branch-info<br/>测试]
```

| Skill | 描述 | 触发场景 | 产出示例 |
|-------|------|----------|----------|
| [script-specification](./script-specification) | 帮助创建符合统一要求的脚本 | "创建脚本" | |
| [script-to-homebrew](./script-to-homebrew) | 将脚本整合到 qbase 库 | "整合到qbase" | 发布qbase |
| [script-qtool](./script-qtool) | 操作 CQCI 工具集 | 包含 "script-qtool" 的指令 | |
| [script-test-branch-info](./script-test-branch-info) | 测试分支信息 | "测试分支信息" | |

---

### 🔧 功能模块
| Skill                                                  | 描述                                        | 触发场景       | 产出示例   |
| ------------------------------------------------------ | ------------------------------------------- | -------------- | ---------- |
| [dev-fw-setting-ai-models](./dev-fw-setting-ai-models) | AI应用通用架构，包含模型选择、API Key管理等 | "创建 AI 网页" | AI聊天应用 |
| [project-repos-with-pods-draw](./project-repos-with-pods-draw) | 整合 repos+pod 数据，渲染为项目列表 | "生成项目列表"、"渲染项目列表" | repos_with_pods.json + 项目列表.md/html |
| [opencode-sessions-manager](./opencode-sessions-manager) | opencode 会话自动记录与恢复 | "配置opencode会话管理" | source_opencode.sh + ~/Downloads/我的会话id.md |
---

### 💬 创意娱乐

```mermaid
graph LR
    A[💬 life-reply-crush<br/>回复] <--> B[🎮 life-emoji-idiom<br/>猜成语]
```

| Skill                                  | 描述                           | 触发场景     | 产出示例          |
| -------------------------------------- | ------------------------------ | ------------ | ----------------- |
| [life-reply-crush](./life-reply-crush) | 生成幽默撩人、有情绪张力的回复 | `crush: xxx` | crush: 今天忙啥呢 |
| [life-emoji-idiom](./life-emoji-idiom) | 根据emoji符号猜成语            | "猜成语"     | 🙄🐯🧧🏮              |
| [life-travel-guide](./life-travel-guide) | 按《北京旅游》方法生成旅游攻略文档 | "写一份 xx 旅游攻略" | xx旅游.md |





---

## 在 ChatGPT 等中使用

提示词如下：

**开头：复制文档标题之后内容**

**过渡**：

> 以后我输入 "crush: xxx" 的格式，你就直接生成回复。

或

> 以后我说"猜成语"或发送emoji图片，你就帮我猜成语。

**结尾：明白请回复"明白"**



---

## 安装到 OpenCode

### 方式一：Plugin 方式（推荐）

参考：https://github.com/obra/superpowers

告诉 OpenCode：
```
Fetch and follow instructions from https://raw.githubusercontent.com/dvlproad/AI-qskills/refs/heads/main/.opencode/INSTALL.md
```

或者在 `opencode.json` 中添加：

```json
{
  "plugin": ["ai-qskills@git+https://github.com/dvlproad/AI-qskills.git"]
}
```

### 方式二：手动软链接（简单）

```bash
# 注意：原文件不能使用相对路径，会导致无法正确链接，及显示原身失败，必须使用绝对路径
# 注意：原文件不能使用相对路径，会导致无法正确链接，及显示原身失败，必须使用绝对路径
# 注意：原文件不能使用相对路径，会导致无法正确链接，及显示原身失败，必须使用绝对路径

# 克隆仓库后链接整个 AI-qskills 目录（必须使用绝对路径）
ln -s "/Users/用户名/Project/AI/AI-qskills" ~/.config/opencode/skills/ai-qskills

# 或者链接单个 skill
ln -s "/Users/用户名/Project/AI/AI-qskills/life-reply-crush" ~/.config/opencode/skills/life-reply-crush
```





---

## 开发新 Skill

1. 在 `AI-qskills/` 目录下创建新的 skill 文件夹
2. 文件夹内必须包含 `SKILL.md` 文件，格式如下：

```yaml
---
name: skill-name
description: |
  技能描述，说明什么时候触发这个技能
---

# 技能内容
```

3. 更新 `.opencode/plugins/ai-qskills.js` 中的 `skillsDir` 配置，确保新 skill 被加载
4. 更新 `.opencode/INSTALL.md` 中的 Available Skills 部分
5. 在本 README.md 的 Skills 表格中添加新 skill



---

## 调用关系总览

跨分类的 Skill 调用/引用关系（仅列出有相互调用的 Skill，其余为独立 Skill）。📄 标记的为规范/方案文件，非 Skill 目录。

> 本图依据 [organize-skill-to-md](./organize-skill-to-md) 对每个 SKILL.md 的跨 skill 引用分析绘制。

### 图例

| 线型 | 含义 |
|------|------|
| `-->` | **路由/流转** — 由 Skill 自身逻辑路由到下一个 Skill |
| `==o` | **脚本调用** — 调用目标 Skill 目录下的脚本文件执行 |
| `-..->` | **引用** — 实现时引用目标 Skill 的方案/模式作为基础设施 |

### 维护规则

1. **新增 Skill 后**：判断是否与其他 Skill 有调用/引用关系。有则画入流程图，加表格行；无则只在独立列表追加
2. **修改路径后**：只改连线标签，不动节点；如需插中间步骤，在目标节点前声明新节点，原连线改接到新节点
3. **保持 record-router 唯一**：`record-router` 只能出现一次，凡涉及路由入库的闭环都指向它，不复制节点
4. **线型选择**：AI 路由走 `-->`，调用脚本走 `==o`，仅引用方案/模式走 `-..->`
5. **就近原则**：同一管线的节点在声明顺序上聚在一起（如 `RSR` 紧邻脚本管线 `SH→SQ→ST`），避免同域节点分离难读

### 有引用/调用的 Skill 联动关系

```mermaid
flowchart TD
    RR[record-router] -->|脚本入库| RSR[record-to-script-repo]
    RR -->|创建/完善| RS[record-to-skill]
    RR -->|写博客| RH[record-to-hexo-blog]

    RH -.->|A7/B7 独立.html→引用其Step6| NB[normalize-blog-style]
    HTH([📄 层级数据表格展示规范]) -.->|档位实现→引用其优先级链模式| PC([📄 优先级链模式])

    WRITE[写脚本] -->|按规范| SP[script-specification]
    SP -->|创建完脚本| CHECK{是否已在<br/>目标目录}
    CHECK -->|是| SH[script-to-homebrew]
    CHECK -->|否→路由入库| RR
    RSR -->|入库后| SH
    SH -->|发布后| SQ[script-qtool]
    SQ -->|使用后| ST[script-test-branch-info]

    WRITE_CODE[写代码结构] -->|整理| OCM[organize-code-to-md]
    OCM -->|产出| BRANCH_MD[[qbase/branch.md]]
    WRITE_MD[写文档结构] -->|整理| OMD[organize-skill-to-md]
    OMD -->|产出| README_SKILL[[本README.md<br/>Skill分类详解]]

    POD_LIST[整理Pod列表] -->|进入| S1
    
    subgraph NP_SKILL["project-repos-with-pods-draw"]
        direction LR
        S1[project-repos-action\n获取repos] --> S2[project-pods-action\n获取pod]
        S2 --> S3[Step 3\n整合]
        S3 --> S45[Step 4-5\n匹配+渲染]
        S45 --> S6[Step 6\nHTML]
    end

    S6 -..->|数据方案| HL([📄 数据加载【HTML】规范])
    S6 -..->|层级表格| HTH([📄 层级数据表格展示规范])
```

### 独立 Skill（无相互调用）

- `dev-fw-setting-ai-models`
- `life-emoji-idiom`
- `life-reply-crush`
- `life-travel-guide`
- `opencode-sessions-manager`

## 踩坑记录

### 1. `.cocoapods/repos/` 与 source 目录不同步

`pods_fetch_to_md.sh` 扫描的是 `~/.cocoapods/repos/gitee-dvlproad-dvlproadspecs/`（CocoaPods 本地缓存），但用户的手动修改是在 `~/Project/Gitee/dvlproadSpecs/`（源代码目录）。两者不是同一份文件，会导致同一 podspec 在两个目录下有不同内容。

**处理**：修改 podspec 后需要 `rsync` 到 `.cocoapods/repos/`，或者执行 `pod repo push` 更新。

### 2. `dvlproad项目列表.html` Pod 展开行缺少 `<tr>` 开标签

`renderRepoTable()` 中 pod 子行（有 Pod 的 repo 下的子表）拼接 HTML 时，只输出了 `</td></tr>` 闭合标签，缺少了 `<tr class="pod-subspec-row"><td colspan="N">` 开标签。导致有 Pod 的 repo 后的所有后续行 HTML 结构破碎，渲染为纯文本粘合在一起。

**表现**：有 Pod 的 repo（如 `001-UIKit-CQDemo-iOS`）之后的每一个 repo 行（如 `001-UIKit-CQDemo-Flutter`）全部串成一行文本，列分隔符消失。

**根因**：`colspan` 变量定义了但未用于开标签，`renderPodCompactTable()` 返回的 `<div>` 直接跟在 `</tr>` 之后，脱离了表格上下文。

**修复**：在 `renderPodCompactTable()` 前加回 `<tr class="pod-subspec-row" id="..."><td colspan="..." style="padding:0;">`，用 `hidePod` 控制初始 hidden 状态。

### 3. `life-emoji-idiom` 示例页引用了不存在的 `common.js`

`life-emoji-idiom/example/emoji-idiom-guess.html` 曾引用 `../common-model-struct/resources/common.js`，但仓库内没有 `common-model-struct` 目录，导致该页的公共函数（`initCommonUI` / `getApiKey` 等）从未加载，页面实际不可用。

**处理**：统一改为 `../../dev-fw-setting-ai-models/resources/common.js`，与 `life-reply-crush/example/reply-crush-generator.html` 一致。


## 实现决策

### API Key 明文切换（眼睛按钮）

背景：API Key 输入框是 `type="password"`，一长串无规律字符在密文下无法确认是否粘贴完整、是否带空格、是否选错平台。增加眼睛按钮切换明文，属于密码框标准做法。

- **范围选 B（改公共层）**：该输入框是「公共部分」，同样的 markup 存在于 `dev-fw-setting-ai-models/resources/base.html`、`life-reply-crush/example/reply-crush-generator.html`、`life-emoji-idiom/example/emoji-idiom-guess.html`；切换逻辑属于公共函数，放 `dev-fw-setting-ai-models/resources/common.js`。只改单个示例会导致以后由模板生成的新页面退化。
- **交互选 A（点击切换）**：默认密文，点一下显示明文，再点回密文。按住显示虽更安全，但触屏长按会触发系统菜单。
- **实现选「HTML 写结构 + JS 写逻辑」**：`base.html` 是模板来源，结构需在模板可见；纯 JS 运行时注入会把结构藏进字符串；纯 CSS 的 `-webkit-text-security` 不跨浏览器。
- 结构：`input` 外包 `relative flex-1`，input 加 `pr-12`；右侧绝对定位 `button type="button" id="toggleApiKey"`，内嵌 eye / eye-off 两种 Heroicons SVG。密文时 `aria-label` / `title` 为「显示 API Key」并显示 eye，明文时为「隐藏 API Key」并显示 eye-off。
- 逻辑：`common.js` 的 `toggleApiKeyVisibility()` 在 `password` ↔ `text` 间切换并同步图标与文案；`initCommonUI()` 绑定 click。默认密文，不记住明文状态。

### Crush 回复生成：无 UI 核心 + CLI（第一阶段）

目标：把 `reply-crush-generator.html` 里的纯计算逻辑抽出来，让 UI 尚未就绪时也能直接得到生成结果。**本次只做 CLI，不改 `SKILL.md`**（选 C：先 CLI，之后再接 skill）。

决策：

- **Prompt 选 A**：复用页面里的精简版 `SYSTEM_PROMPT`（当前在 `reply-crush-generator.html` 内联），原样搬进核心模块，页面改为引用同一份，CLI 与页面输出一致；后续接 skill 时再决定是否升级为 `SKILL.md` 详细版。
- **CLI 选 A**：`node reply-crush-cli.js "对方说的话" --platform deepseek|siliconflow [--model ...] [--api-key ...] [--format json|text]`。默认输出 JSON `{"replies":[{type,content}],"usage":{...}}`，`--format text` 每行 `类型: 回复`。缺参退出码 2，API 错误写 stderr 退出码 1。
- **API Key 来源**：页面里输入框 → `initCommonUI()` 从 `localStorage['api_key_<平台>']` 回填 → `saveApiKey()` 写回 → `getApiKey()` 取输入框或 localStorage → `Authorization: Bearer`。CLI 读不到浏览器 localStorage，因此优先 `--api-key`，否则读环境变量 `DEEPSEEK_API_KEY` / `SILICONFLOW_API_KEY`。
- **命名**：CLI 文件用 `reply-crush-cli.js` 而非通用 `cli.js`，避免与未来其他 skill 的 CLI 混淆；测试文件同名加 `.test.js`。
- **测试范围**：只保留 core/CLI 的 `node:test`（6 + 7）；删除页面静态接线测试 `html-integration.test.js`，页面是否接 core 靠人工 review，避免脆弱字符串断言。

设计要点：

1. 新增 `life-reply-crush/scripts/reply-crush-core.js`：双环境模块（浏览器挂 `window.ReplyCrushCore`，Node 用 `module.exports`），导出 `SYSTEM_PROMPT`、`buildUserPrompt(input)`、`parseReplies(content)`（从 `renderAIReplies` 正则段抽出）、`generate({endpoint, model, apiKey, input})`（fetch + 错误处理，返回 `{content, usage}`）。无 DOM、无 localStorage、无依赖，Node 18+ 自带 `fetch`。
2. 新增 `life-reply-crush/scripts/reply-crush-cli.js`：解析 argv、解析 API Key、调用 core、按 `--format` 输出；平台默认 baseUrl/model（endpoint 由 helper 派生）从 `platforms.js` 共享读取，页面继续用 `common.js` 的 `PLATFORMS`。
3. 修改 `life-reply-crush/example/reply-crush-generator.html`：删掉内联 `SYSTEM_PROMPT`，引入 core 脚本；`generateReplies()` 调 core 的 `generate()`，`renderAIReplies()` 调 core 的 `parseReplies()` 后只负责渲染卡片，页面行为与输出不变。
4. 验证：仓库无测试框架/构建系统，用 13 个 `node:test`（core 6 + CLI 7）、`node --check`、`node reply-crush-cli.js --help`、`git diff --check`；不发真实 API 请求，不新增依赖。


### Emoji 猜成语：无 UI 核心 + CLI

目标：把 `emoji-idiom-guess.html` 的 prompt 与请求抽成双环境核心，并提供 CLI，让 UI 未就绪时也能直接猜成语。

决策：

- **范围选 A**：完全对齐 reply-crush，新增 core/CLI/测试，不改 `life-emoji-idiom/SKILL.md`。
- **Prompt 复用 HTML 精简版**：与 iOS `AIReplySDK` 的 `emojiIdiom` preset 基本一致；不用 `SKILL.md` 详细版，CLI 不引入图片确认流程。
- **CLI 输出**：默认 JSON `{"content":"...","usage":{...}}`，`--format text` 输出纯答案；不解析自由文本。
- **平台配置**：`dev-fw-setting-ai-models/resources/platforms.js` 是唯一数据源，`common.js` 与两个 core 都读它；HTML 必须先引 `platforms.js` 再引 `common.js`。
- **测试**：core 4 项 + CLI 7 项，沿用 `node:test`；不写 HTML 静态接线测试。

设计要点：

1. `life-emoji-idiom/scripts/emoji-idiom-core.js`：双环境纯核心，导出 `SYSTEM_PROMPT`、`buildUserPrompt(input)`、`generate({endpoint, model, apiKey, input})`、`PLATFORM_DEFAULTS` 别名；浏览器挂 `window.EmojiIdiomCore`。
2. `life-emoji-idiom/scripts/emoji-idiom-cli.js`：`node emoji-idiom-cli.js "👦💰👩🐱" [--platform deepseek|siliconflow] [--model MODEL] [--api-key KEY] [--format json|text]`。
3. `life-emoji-idiom/example/emoji-idiom-guess.html`：删内联 prompt 与 `fetch`，改调 `EmojiIdiomCore.generate()`，`renderResult()` 只负责渲染。

踩坑：`platforms.js` 必须在 `common.js` 之前加载，否则 `common.js` 顶层 `PLATFORMS` 未定义；两个 core 的 `PLATFORM_DEFAULTS` 都只是共享配置的别名。



### Core 请求层去重

目标：把两个业务 core 中重复的 `generate` HTTP 请求实现收敛到共享层，避免错误文案和请求字段双份维护。

决策：

- **只抽 `generate`**：不动 CLI、不抽平台加载、不抽导出助手、不改业务 prompt。
- **共享文件**：`dev-fw-setting-ai-models/resources/chat-request.js`，双环境导出 `generateChatCompletion({endpoint, model, apiKey, systemPrompt, userPrompt, temperature})`。
- **对外 API 不变**：两个 core 仍导出原字段，CLI 和页面调用方式不变。
- **测试策略**：共享层完整测请求与错误，两个 core 只测 prompt 转发；共享 4 + reply-crush 13 + emoji 11，总计 28，不写 HTML 静态测试。

踩坑：HTML 必须先引 `platforms.js`，再引 `chat-request.js`，最后引 `common.js` 和业务 core；否则 `common.js` 取不到全局 `PLATFORMS`，或 core 取不到 `window.ChatRequest`。

### platforms.js 改为 baseUrl

目标：平台配置层只保留 `baseUrl`，完整 chat completions endpoint 通过 `getChatEndpoint(platform)` 统一派生，便于外部 OpenAI-compatible 项目直接复用 `baseUrl`。

决策：

- **配置层**：`platforms.js` 使用 `baseUrl`，不再存完整 `endpoint` 字符串。
- **派生 helper**：导出并挂载 `getChatEndpoint(platform)`，返回 `<baseUrl>/chat/completions`（自动去尾斜杠）。
- **请求层不变**：`chat-request.js` 和两个 core 仍接收完整 `endpoint`；调用处改用 helper 派生 endpoint。
- **测试**：新增 `platforms.test.js` 5 项；全量 33 项（platforms 5 + chat-request 4 + reply-crush 13 + emoji 11）。

## 版本记录

更多版本记录想看每个 SKILL 内部的版本记录

### 0.0.10 (2026-10-14)
- 新增 [life-travel-guide](./life-travel-guide): 按《北京旅游》攻略的结构与方法生成旅游攻略文档（待办表、交通深链、酒店对比、每日行程、门票预约表）

### 0.0.9 (2026-05-21)
- **坑**: `dvlproad项目列表.html` renderRepoTable pod 子行缺少 `<tr>` 开标签，有 Pod 的 repo 后所有行 HTML 结构破碎
- 优化 [normalize-blog-style](./normalize-blog-style): 标题改为「博客风格与视觉美化」；新增 Step 14 视觉美化特效

### 0.0.8 (2026-05-12)
- **坑**: `.cocoapods/repos/` 与 source 目录不同步，需 `rsync`

### 0.0.8 (2026-05-12)
- 新增 [project-repos-with-pods-draw](./project-repos-with-pods-draw): podspec 规范化（子库注释 + description），可选同步到项目列表，还支持直接生 HTML 版项目列表（dvlproad项目列表.html），与 markdown 版同类名同目录
- 生成了 `dvlproad项目列表.html`，从 `repos_with_pods.json` 直接渲染项目列表，包含分类导航、搜索、公有/私有筛选、Pod 展示及子库详情折叠功能

### 0.0.7 (2026-05-10)
- merge organize-pod-to-md → [project-repos-with-pods-draw](./project-repos-with-pods-draw): 获取 Pod + 匹配到项目列表功能合并入 project-repos-with-pods-draw

### 0.0.6 (2026-04-25)
- 新增 [project-repos-action](./project-repos-action) skill：整理 GitHub 和 Gitee 仓库列表为分类文档

### 0.0.5 (2026-04-13)
- 新增 [record-to-skill](./record-to-skill) skill：优化和完善用户创建的 skill
- 修复 [script-to-homebrew](./script-to-homebrew) skill：修复AI执行skill中断问题，让AI可以按skill自动执行完整个流程

### 0.0.4 (2026-04-11)
- 新增 [script-specification](./script-specification) skill：帮助用户创建符合统一要求的脚本
- 新增 [script-to-homebrew](./script-to-homebrew) skill：将独立脚本整合到 qbase 库中

### 0.0.2 (2026-04-1)

- 新增 [life-reply-crush](./life-reply-crush) skill：生成幽默撩人、有情绪张力的回复，让对方笑、脸红、想继续聊
- 新增 [emoji-idiom](./emoji-idiom) skill：根据emoji符号猜成语，支持谐音法、象形法、组合法

