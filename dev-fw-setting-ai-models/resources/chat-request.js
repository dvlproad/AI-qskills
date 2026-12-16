async function generateChatCompletion({ endpoint, model, apiKey, systemPrompt, userPrompt, temperature = 0.9 }) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature
    })
  });

  const raw = await response.text();
  let data = null;
  try {
    data = JSON.parse(raw);
  } catch {
    data = null;
  }

  if (!response.ok) {
    const errorMsg = data?.error?.message || data?.message || raw || '未知错误';
    throw new Error(`请求失败 (${response.status}): ${errorMsg}`);
  }

  return {
    content: data?.choices?.[0]?.message?.content || '',
    usage: data?.usage || {}
  };
}

if (typeof module !== 'undefined' && module.exports) module.exports = { generateChatCompletion };
else if (typeof window !== 'undefined') window.ChatRequest = { generateChatCompletion };
