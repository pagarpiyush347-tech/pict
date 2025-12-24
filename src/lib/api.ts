// API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// API utility functions
export const api = {
  // Auth endpoints
  register: async (name: string, email: string, password: string, type: 'investor' | 'advisor') => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, type })
    });
    return handleResponse(response);
  },

  login: async (email: string, password: string, type: 'investor' | 'advisor') => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, type })
    });
    return handleResponse(response);
  },

  getCurrentUser: async (token: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return handleResponse(response);
  },

  updateProfile: async (token: string, name?: string, profileImage?: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, profileImage })
    });
    return handleResponse(response);
  },

  updateBalance: async (token: string, balance: number) => {
    const response = await fetch(`${API_BASE_URL}/auth/balance`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ balance })
    });
    return handleResponse(response);
  },

  // Portfolio endpoints
  getPortfolio: async (token: string) => {
    const response = await fetch(`${API_BASE_URL}/portfolio`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return handleResponse(response);
  },

  updatePortfolio: async (token: string, positions: any[], totalValue: number, totalPnL: number, totalPnLPercent: number) => {
    const response = await fetch(`${API_BASE_URL}/portfolio/positions`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ positions, totalValue, totalPnL, totalPnLPercent })
    });
    return handleResponse(response);
  },

  // Transaction endpoints
  getTransactions: async (token: string, limit?: number, skip?: number, tradingType?: string) => {
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());
    if (skip) params.append('skip', skip.toString());
    if (tradingType) params.append('tradingType', tradingType);

    const response = await fetch(`${API_BASE_URL}/transactions?${params}`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return handleResponse(response);
  },

  createTransaction: async (token: string, type: 'buy' | 'sell', symbol: string, quantity: number, price: number, tradingType?: string) => {
    const response = await fetch(`${API_BASE_URL}/transactions`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ type, symbol, quantity, price, tradingType })
    });
    return handleResponse(response);
  },

  // Budget endpoints
  getBudget: async (token: string, month?: string) => {
    const params = month ? `?month=${month}` : '';
    const response = await fetch(`${API_BASE_URL}/budget${params}`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return handleResponse(response);
  },

  updateBudget: async (token: string, monthlyBudget?: number, categories?: any[]) => {
    const response = await fetch(`${API_BASE_URL}/budget`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ monthlyBudget, categories })
    });
    return handleResponse(response);
  },

  // Savings goals endpoints
  getSavingsGoals: async (token: string, status?: string) => {
    const params = status ? `?status=${status}` : '';
    const response = await fetch(`${API_BASE_URL}/savings${params}`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return handleResponse(response);
  },

  createSavingsGoal: async (token: string, goal: any) => {
    const response = await fetch(`${API_BASE_URL}/savings`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(goal)
    });
    return handleResponse(response);
  },

  updateSavingsGoal: async (token: string, id: string, updates: any) => {
    const response = await fetch(`${API_BASE_URL}/savings/${id}`, {
      method: 'PUT',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updates)
    });
    return handleResponse(response);
  },

  contributeSavingsGoal: async (token: string, id: string, amount: number) => {
    const response = await fetch(`${API_BASE_URL}/savings/${id}/contribute`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ amount })
    });
    return handleResponse(response);
  },

  deleteSavingsGoal: async (token: string, id: string) => {
    const response = await fetch(`${API_BASE_URL}/savings/${id}`, {
      method: 'DELETE',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return handleResponse(response);
  },

  // Stock endpoints
  getStocks: async (token: string, search?: string) => {
    const params = search ? `?search=${search}` : '';
    const response = await fetch(`${API_BASE_URL}/stocks${params}`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return handleResponse(response);
  },

  getStockDetails: async (token: string, symbol: string) => {
    const response = await fetch(`${API_BASE_URL}/stocks/${symbol}`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return handleResponse(response);
  },

  getStockHistory: async (token: string, symbol: string, period: string = '1M') => {
    const response = await fetch(`${API_BASE_URL}/stocks/${symbol}/history?period=${period}`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return handleResponse(response);
  }
};

// Response handler
async function handleResponse(response: Response) {
  // Check if response has content
  const contentType = response.headers.get('content-type');
  const hasJsonContent = contentType && contentType.includes('application/json');
  
  let data;
  try {
    // Only try to parse JSON if there's content
    const text = await response.text();
    data = text ? JSON.parse(text) : {};
  } catch (error) {
    console.error('Failed to parse response:', error);
    data = {};
  }
  
  if (!response.ok) {
    throw new Error(data.error || data.message || 'Something went wrong');
  }
  
  return data;
}

// Token management
export const tokenManager = {
  getToken: () => localStorage.getItem('authToken'),
  setToken: (token: string) => localStorage.setItem('authToken', token),
  removeToken: () => localStorage.removeItem('authToken')
};
