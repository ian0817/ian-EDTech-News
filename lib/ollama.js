const { callGroq } = require('./groq');

async function summarize(title, content) {

  return callGroq('你是一位教育科技領域的新聞編輯，專門用繁體中文撰寫新聞摘要。', `請為以下新聞產生摘要。

要求：
1. 3~5 句話概述重點
2. 標出關鍵人物、機構、數據
3. 最後一句給出這則新聞對「數位學習」或「教育科技」的啟示

標題：${title}

內文：
${content}`, { temperature: 0.3, maxTokens: 500 });
}

module.exports = { summarize };
