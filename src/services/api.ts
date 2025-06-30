const API_BASE_URL = import.meta.env.VITE_BASE_URL;

export const API_ENDPOINTS = {
  // Auth endpoints
  REGISTER: '/api/user/register',
  LOGIN: '/api/login',

  // Schedule endpoints
  ALL_SCHEDULES: '/api/user/schedules',
  TODAY_SCHEDULES: '/api/user/schedules/today',
  SCHEDULE_DETAILS: '/api/user/schedules',
  START_VISIT: '/api/user/schedules',
  END_VISIT: '/api/user/schedules',

  // Health check
  STATUS: '/status',

  //tasks
  TASK: '/tasks',
};

export const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  const token = localStorage.getItem('token');
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
  }

  return response.json();
};
