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
    // Check if API key is configured
    if (!OPENAI_API_KEY || OPENAI_API_KEY === '') {
      throw new Error('OpenAI API key is not configured. Please add VITE_OPENAI_API_KEY to your .env file.');
    }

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
        top_p: 1,
        frequency_penalty: 0.5,
        presence_penalty: 0.3
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `HTTP ${response.status}`;
      throw new Error(`OpenAI API error: ${errorMessage}`);
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('Invalid response from OpenAI API');
    }
    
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

/**
 * Get comprehensive financial insights based on spending and savings data
 * @param {Object} financialData - Complete financial data
 * @returns {Promise<string>} AI-generated insights
 */
export const getFinancialInsights = async (financialData) => {
  const {
    totalSpending,
    monthlyBudget,
    savingsRate,
    budgetRemaining,
    spendingPercent,
    categories,
    savingsGoals
  } = financialData;

  // Generate real-time insights based on actual data (works without API key)
  let insights = `📊 Financial Health Assessment:\n\n`;
  
  // Budget status
  if (spendingPercent >= 90) {
    insights += `🚨 Critical: You've used ${spendingPercent.toFixed(1)}% of your budget! Only ₹${budgetRemaining.toLocaleString('en-IN')} left.\n`;
    insights += `Action: Avoid all non-essential purchases for the rest of the month.\n\n`;
  } else if (spendingPercent >= 75) {
    insights += `⚠️ Warning: ${spendingPercent.toFixed(1)}% of budget used with ₹${budgetRemaining.toLocaleString('en-IN')} remaining.\n`;
    insights += `Action: Review and postpone optional expenses until next month.\n\n`;
  } else {
    insights += `✅ Good: Only ${spendingPercent.toFixed(1)}% of budget used. You have ₹${budgetRemaining.toLocaleString('en-IN')} remaining.\n\n`;
  }

  // Savings assessment
  insights += `💰 Savings Analysis:\n`;
  if (savingsRate < 10) {
    insights += `📉 Your ${savingsRate.toFixed(1)}% savings rate is concerning. Target: 20%+\n`;
    insights += `• Cut one major expense category by 25%\n`;
    insights += `• Move the savings immediately to a separate account\n\n`;
  } else if (savingsRate >= 20) {
    insights += `🎯 Excellent ${savingsRate.toFixed(1)}% savings rate! You're beating the 20% goal.\n`;
    insights += `• Consider investing ₹${Math.round(totalSpending * 0.1).toLocaleString('en-IN')} in index funds\n`;
    insights += `• Build an emergency fund of 6 months expenses\n\n`;
  } else {
    insights += `📈 Good ${savingsRate.toFixed(1)}% savings rate. Push for 20%!\n`;
    insights += `• Find ₹${Math.round((monthlyBudget * 0.2 - (monthlyBudget - totalSpending))).toLocaleString('en-IN')} more to save monthly\n\n`;
  }

  // Category insights
  const sortedCategories = [...categories].sort((a, b) => b.percentUsed - a.percentUsed);
  const topCategory = sortedCategories[0];
  
  if (topCategory && topCategory.percentUsed > 90) {
    insights += `🔴 Critical Alert - ${topCategory.name}:\n`;
    insights += `${topCategory.percentUsed.toFixed(0)}% used (₹${topCategory.spent.toLocaleString('en-IN')} / ₹${topCategory.allocated.toLocaleString('en-IN')})\n`;
    insights += `• Stop spending in this category immediately!\n\n`;
  } else if (topCategory && topCategory.percentUsed > 75) {
    insights += `🟡 Watch Out - ${topCategory.name}:\n`;
    insights += `${topCategory.percentUsed.toFixed(0)}% used. Reduce by 20% this week.\n\n`;
  }

  // Goals progress
  if (savingsGoals && savingsGoals.length > 0) {
    const totalGoalProgress = savingsGoals.reduce((sum, g) => sum + g.progress, 0) / savingsGoals.length;
    insights += `🎯 Goals Progress: ${totalGoalProgress.toFixed(0)}% average\n`;
    const behindGoals = savingsGoals.filter(g => g.progress < 50);
    if (behindGoals.length > 0) {
      insights += `• Focus on: ${behindGoals.map(g => g.name).join(', ')}\n`;
    }
  }

  insights += `\n✨ Quick Wins:\n`;
  insights += `• Cancel unused subscriptions (typical save: ₹500-1000)\n`;
  insights += `• Cook at home 3 more days/week (save ~₹2000)\n`;
  insights += `• Use public transport twice/week (save ~₹500)\n`;

  return Promise.resolve(insights);
};

/**
 * Predict next month's spending based on current patterns
 * @param {Object} financialData - Current financial data
 * @returns {Promise<number>} Predicted spending amount
 */
export const predictNextMonthSpending = async (financialData) => {
  // Real-time calculation without API
  const daysInCurrentMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
  const currentDay = new Date().getDate();
  const dailyAverage = financialData.totalSpending / currentDay;
  return Promise.resolve(Math.round(dailyAverage * daysInCurrentMonth));
};

export default {
  sendChatMessage,
  generateSpendingInsights,
  generateQuickActions,
  analyzeSpending,
  generateBudgetRecommendations,
  getFinancialInsights,
  predictNextMonthSpending,
  isOpenAIConfigured
};