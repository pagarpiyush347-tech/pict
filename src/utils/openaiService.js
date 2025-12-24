// OpenAI Service for Financial Chat Assistant

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

// System prompt for financial assistant
const SYSTEM_PROMPT = `You are FinanceAI, an expert personal financial assistant. Your role is to help users understand their spending habits, create budgets, and achieve financial goals.

Guidelines:
- Be friendly, encouraging, and supportive
- Provide specific, actionable advice based on the user's financial data
- Use data and numbers to support your recommendations
- Break down complex financial concepts into easy-to-understand explanations
- Always prioritize the user's financial well-being
- If you don't have specific data, make reasonable assumptions and clearly state them
- Format responses with clear structure using bullet points and sections when appropriate
- Keep responses concise but informative (aim for 100-200 words unless detailed analysis is requested)`;

/**
 * Send a message to OpenAI and get a response
 * @param {string} message - User's message
 * @param {Array} conversationHistory - Previous messages for context
 * @returns {Promise<string>} - AI response
 */
export async function sendChatMessage(message, conversationHistory = []) {
  try {
    const messages = [
      {
        role: 'system',
        content: SYSTEM_PROMPT
      },
      ...conversationHistory,
      {
        role: 'user',
        content: message
      }
    ];

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: messages,
        temperature: 0.7,
        max_tokens: 500,
        max_tokens: 500,
        top_p: 1,
        frequency_penalty: 0.5,
        presence_penalty: 0.3
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    throw error;
  }
}

/**
 * Generate spending insights based on user data
 * @param {Object} userData - User's financial data
 * @returns {Promise<Array>} - Array of insights
 */
export async function generateSpendingInsights(userData) {
  try {
    const prompt = `Based on this financial data, provide 3-5 key spending insights:
${JSON.stringify(userData, null, 2)}

Format each insight as: {type: 'increase'|'decrease'|'warning', title: 'Short title', description: 'Brief description'}`;

    const response = await sendChatMessage(prompt);
    // Parse the response and return structured insights
    return parseInsights(response);
  } catch (error) {
    console.error('Error generating insights:', error);
    return [];
  }
}

/**
 * Parse insights from AI response
 * @param {string} response - AI response text
 * @returns {Array} - Parsed insights
 */
function parseInsights(response) {
  // Simple parsing logic - in production, use more robust parsing
  try {
    const insights = [];
    const lines = response.split('\n').filter(line => line.trim());
    
    lines.forEach(line => {
      if (line.includes('increase') || line.includes('up') || line.includes('more')) {
        insights.push({
          type: 'increase',
          title: line.substring(0, 50),
          description: line
        });
      } else if (line.includes('decrease') || line.includes('down') || line.includes('less')) {
        insights.push({
          type: 'decrease',
          title: line.substring(0, 50),
          description: line
        });
      } else {
        insights.push({
          type: 'warning',
          title: line.substring(0, 50),
          description: line
        });
      }
    });
    
    return insights.slice(0, 5);
  } catch (error) {
    return [];
  }
}

/**
 * Generate quick action suggestions
 * @param {Object} context - Current conversation context
 * @returns {Array<string>} - Suggested actions
 */
export function generateQuickActions(context) {
  const suggestions = [
    "Show my spending this month",
    "How can I save more?",
    "Analyze my budget",
    "Investment recommendations",
    "Track my savings goals"
  ];
  
  return suggestions;
}

/**
 * Generate spending analysis based on user data
 * @param {Object} spendingData - User's spending data
 * @returns {Promise<string>} AI analysis
 */
export const analyzeSpending = async (spendingData) => {
  const prompt = `Analyze the following spending data and provide insights:\n${JSON.stringify(spendingData, null, 2)}\n\nProvide a brief analysis with key observations and recommendations.`;
  
  return sendChatMessage(prompt, []);
};

/**
 * Generate budget recommendations
 * @param {Object} financialProfile - User's financial profile
 * @returns {Promise<string>} Budget recommendations
 */
export const generateBudgetRecommendations = async (financialProfile) => {
  const prompt = `Based on this financial profile:\n${JSON.stringify(financialProfile, null, 2)}\n\nSuggest a realistic budget breakdown with specific amounts for different categories.`;
  
  return sendChatMessage(prompt, []);
};

/**
 * Check if OpenAI is properly configured
 * @returns {boolean} Configuration status
 */
export const isOpenAIConfigured = () => {
  const apiKey = import.meta.env?.VITE_OPENAI_API_KEY;
  return apiKey && apiKey?.length > 0 && apiKey !== 'your_vite_openai_api_key';
};

export default {
  sendChatMessage,
  generateSpendingInsights,
  generateQuickActions,
  analyzeSpending,
  generateBudgetRecommendations,
  isOpenAIConfigured
};