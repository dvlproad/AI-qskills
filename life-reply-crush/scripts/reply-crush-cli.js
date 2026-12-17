const { PLATFORM_DEFAULTS, parseReplies, generate } = require('./reply-crush-core.js');
const { getChatEndpoint } = require('../../dev-fw-setting-ai-models/resources/platforms.js');

function usage() {
  return '用法: node reply-crush-cli.js "对方说的话" [--platform deepseek|siliconflow] [--model MODEL] [--api-key KEY] [--format json|text]';
}

function parseArgs(argv) {
  const args = {
    input: '',
    platform: 'deepseek',
    model: null,
    apiKey: null,
    format: 'json',
    help: false
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];

    if (arg === '--help' || arg === '-h') {
      args.help = true;
      continue;
    }

    if (['--platform', '--model', '--api-key', '--format'].includes(arg)) {
      const value = argv[++i];
      if (!value || value.startsWith('--')) throw new Error(`缺少参数值: ${arg}`);
      if (arg === '--platform') args.platform = value;
      if (arg === '--model') args.model = value;
      if (arg === '--api-key') args.apiKey = value;
      if (arg === '--format') args.format = value;
      continue;
    }

    if (arg.startsWith('--')) throw new Error(`未知参数: ${arg}`);
    if (!args.input) args.input = arg;
    else args.input += ` ${arg}`;
  }

  if (!PLATFORM_DEFAULTS[args.platform]) throw new Error(`未知平台: ${args.platform}`);
  if (!['json', 'text'].includes(args.format)) throw new Error(`未知输出格式: ${args.format}`);
  return args;
}

function resolveApiKey(args, env) {
  if (args.apiKey) return args.apiKey;
  return env[`${args.platform.toUpperCase()}_API_KEY`] || '';
}

function formatResult(result, format) {
  if (format === 'text') return result.replies.map(reply => `${reply.type}: ${reply.content}`).join('\n');
  return JSON.stringify(result, null, 2);
}

async function main(argv = process.argv.slice(2), env = process.env) {
  let args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    console.error(error.message);
    console.error(usage());
    process.exitCode = 2;
    return;
  }

  if (args.help) {
    console.log(usage());
    return;
  }

  const input = args.input.trim();
  if (!input) {
    console.error('缺少输入文本');
    console.error(usage());
    process.exitCode = 2;
    return;
  }

  const apiKey = resolveApiKey(args, env);
  if (!apiKey) {
    console.error(`缺少 API Key：设置 ${args.platform.toUpperCase()}_API_KEY 或使用 --api-key`);
    process.exitCode = 2;
    return;
  }

  const platform = PLATFORM_DEFAULTS[args.platform];
  try {
    const data = await generate({
      endpoint: getChatEndpoint(platform),
      model: args.model || platform.model,
      apiKey,
      input
    });
    const result = { replies: parseReplies(data.content), usage: data.usage };
    console.log(formatResult(result, args.format));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) main();

module.exports = { parseArgs, resolveApiKey, formatResult, usage, main };
