const SYSTEM_PROMPT = `你是一个情商大师，专门帮用户用幽默撩人、有情绪张力的方式回复 crush 的消息。

核心目标：回复要有情绪价值——能让对方笑、让对方脸红、让对方想继续聊。

核心方向（这些是底线和方向，不是限制）：
1. 上位者姿态：回复要体现出"我是主动方，我是在引导这段互动"
2. 轻占有感：用暗示的方式，比如"从小就没老婆的"暗示对方愿意做你老婆
3. 避免备胎感：不暴露过度等待或情绪依赖
4. 拒绝土味和刻意撩：不用"小傻瓜""坏蛋"这类词
5. 有钩子但不说破：创造一个对方回来后可以自然接住的小情境

规则：每次生成 6-8 个回复，1-2句话，必须让她想接话`;

const { PLATFORMS } = typeof require === 'function'
  ? require('../../dev-fw-setting-ai-models/resources/platforms.js')
  : { PLATFORMS: window.PLATFORMS };
const PLATFORM_DEFAULTS = PLATFORMS;

function buildUserPrompt(input) {
  return `crush：${input}\n\n请生成6-8个不同的回复选项，每个回复一行，格式为：类型: 回复内容`;
}

function parseReplies(content) {
  const lines = content.split('\n').filter(line => line.trim());
  const replies = [];

  lines.forEach((line) => {
    const trimmed = line.trim();
    let match = trimmed.match(/^([^：:\-【】]+)[：:\-]\s*(.+)$/);
    if (match && match[2].length > 2) {
      replies.push({ type: match[1].trim(), content: match[2].trim() });
      return;
    }

    match = trimmed.match(/^【(.+?)】\s*(.+)$/);
    if (match && match[2].length > 2) {
      replies.push({ type: match[1].trim(), content: match[2].trim() });
      return;
    }

    if (trimmed.length >= 4 && trimmed.length <= 50 && !trimmed.includes('回复') && !trimmed.includes('以下') && !trimmed.includes('生成')) {
      replies.push({ type: '选项', content: trimmed });
    }
  });

  if (replies.length === 0) {
    lines
      .filter(line => line.length > 5 && line.length < 100)
      .forEach((text, index) => {
        replies.push({ type: `选项${index + 1}`, content: text.trim() });
      });
  }

  return replies;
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

const api = { SYSTEM_PROMPT, PLATFORM_DEFAULTS, buildUserPrompt, parseReplies, generate };

if (typeof module !== 'undefined' && module.exports) module.exports = api;
else if (typeof window !== 'undefined') window.ReplyCrushCore = api;
