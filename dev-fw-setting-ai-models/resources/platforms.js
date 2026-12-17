const PLATFORMS = {
    deepseek: {
        name: 'DeepSeek',
        baseUrl: 'https://api.deepseek.com/v1',
        model: 'deepseek-chat',
        apiKeyHelp: '获取 API Key: <a href="https://platform.deepseek.com/" target="_blank" class="underline">https://platform.deepseek.com/</a>',
        pricing: { inputPerM: 0.28, outputPerM: 0.42, currency: '$', url: 'https://api-docs.deepseek.com/quick_start/pricing' }
    },
    siliconflow: {
        name: '硅基流动',
        baseUrl: 'https://api.siliconflow.cn/v1',
        models: [
            { id: 'deepseek-ai/DeepSeek-V3.2', name: 'DeepSeek-V3.2', inputPerM: 2, outputPerM: 3 },
            { id: 'Qwen/Qwen2.5-7B-Instruct', name: 'Qwen2.5-7B', inputPerM: 0, outputPerM: 0, free: true },
            { id: 'THUDM/glm-4-9b-chat', name: 'GLM-4-9B', inputPerM: 0, outputPerM: 0, free: true },
            { id: 'deepseek-ai/DeepSeek-R1-Distill-Qwen-7B', name: 'R1-7B', inputPerM: 0, outputPerM: 0, free: true },
            { id: 'Qwen/Qwen3-8B', name: 'Qwen3-8B', inputPerM: 0, outputPerM: 0, free: true }
        ],
        apiKeyHelp: 'API Key: <a href="https://cloud.siliconflow.cn/me/account/ak" target="_blank" class="underline">https://cloud.siliconflow.cn/me/account/ak</a> | 余额: <a href="https://cloud.siliconflow.cn/me/expensebill" target="_blank" class="underline">https://cloud.siliconflow.cn/me/expensebill</a> | 官网: <a href="https://siliconflow.cn/" target="_blank" class="underline">https://siliconflow.cn/</a>',
        pricing: { inputPerM: 2, outputPerM: 3, currency: '¥', url: 'https://siliconflow.cn/pricing' }
    }
};

function getChatEndpoint(platform) {
    return `${String(platform.baseUrl).replace(/\/+$/, '')}/chat/completions`;
}

if (typeof window !== 'undefined') {
    window.PLATFORMS = PLATFORMS;
    window.getChatEndpoint = getChatEndpoint;
}
if (typeof module !== 'undefined' && module.exports) module.exports = { PLATFORMS, getChatEndpoint };
