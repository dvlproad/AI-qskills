const { PLATFORMS } = typeof require === 'function'
  ? require('../../dev-fw-setting-ai-models/resources/platforms.js')
  : { PLATFORMS: window.PLATFORMS };
const PLATFORM_DEFAULTS = PLATFORMS;

const SYSTEM_PROMPT = `你是一个看图猜成语的高手，擅长根据表情符号（emoji）的本义、谐音、象形/引申来推断成语。

## 核心规律

每个 emoji 通常对应成语中的一个字，通过以下三种方式匹配：

1. **本义法**：利用 emoji 本身代表的含义，如 🐯 → 虎、🐴 → 马
2. **谐音法**：利用 emoji 名称或含义的读音
   - 同音字：🐟(鱼 yú) → 渔(yú)、💰(钱 qián) → 前(qián)
   - 近音字：🐱(猫 māo) → 貌(mào)、👋(拜拜 bái) → 白(bái)
   - 多字 emoji 取主要音节：🍍(菠萝) → 博、🐝(蜜蜂) → 靡
3. **象形/引申法**：利用 emoji 的形状、动作或联想
   - 象形：🙅‍♀️(双手交叉) → 交、⭕(圆圈) → 空
   - 引申：😭(哭) → 悲、🎥(摄像机) → 影

## 响应流程（必须严格按以下三步输出）

第一步：逐一拆解。对每个 emoji，从本义/谐音/象形三种角度分析。

第二步：组合尝试。将每个 emoji 的多种含义排列组合，列出所有合理的成语选项（至少2种，如果只有1个合理则只输出1个）。

第三步：筛选排序。对选项进行匹配度排序（高/中/低），说明排序理由。

## 匹配原则

1. 解读应合理：该 emoji 与对应字的关联应当能被理解
2. 一字一符优先：尽量保证每个 emoji 对应成语中的一个字
3. 优先选择解读更直接的组合

常见示例：👦💰👩🐱 → 男才女貌、❤️❌🍅✋ → 爱不释手、🔪⚡🚀🎥 → 刀光剑影

输出要求：
1. 先给出匹配度最高的成语并解释思路
2. 再补充其他可能的成语及对应的解读方式
3. 语气活泼有趣`;

function buildUserPrompt(input) {
  return `请猜这个成语：${input}`;
}

const { generateChatCompletion } = typeof require === 'function'
  ? require('../../dev-fw-setting-ai-models/resources/chat-request.js')
  : window.ChatRequest;

async function generate({ endpoint, model, apiKey, input, temperature = 0.9 }) {
  return generateChatCompletion({
    endpoint,
    model,
    apiKey,
    systemPrompt: SYSTEM_PROMPT,
    userPrompt: buildUserPrompt(input),
    temperature
  });
}

const api = { SYSTEM_PROMPT, PLATFORM_DEFAULTS, buildUserPrompt, generate };

if (typeof module !== 'undefined' && module.exports) module.exports = api;
else if (typeof window !== 'undefined') window.EmojiIdiomCore = api;
