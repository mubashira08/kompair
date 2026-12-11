const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface ApiResponse<T> {
  data: T;
  status: number;
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const url = `${BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  
  const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = `HTTP error ${response.status}`;
    try {
      const errorData = await response.json();
      if (errorData && typeof errorData.error === 'string') {
        errorMessage = errorData.error;
      } else if (errorData && typeof errorData.message === 'string') {
        errorMessage = errorData.message;
      }
    } catch {
      // response body was not JSON
    }
    throw new Error(errorMessage);
  }

  // Handle empty bodies (204 or empty text)
  const text = await response.text();
  const data = text ? (JSON.parse(text) as T) : ({} as T);

  return {
    data,
    status: response.status,
  };
}

export const api = {
  get: <T = any>(endpoint: string, headers?: Record<string, string>): Promise<ApiResponse<T>> => {
    return request<T>(endpoint, { method: 'GET', headers });
  },
  post: <T = any>(endpoint: string, body?: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> => {
    return request<T>(endpoint, {
      method: 'POST',
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  },
  patch: <T = any>(endpoint: string, body?: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> => {
    return request<T>(endpoint, {
      method: 'PATCH',
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  },
  put: <T = any>(endpoint: string, body?: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> => {
    return request<T>(endpoint, {
      method: 'PUT',
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  },
  delete: <T = any>(endpoint: string, headers?: Record<string, string>): Promise<ApiResponse<T>> => {
    return request<T>(endpoint, { method: 'DELETE', headers });
  },
};
