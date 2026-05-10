const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function apiFetch(path: string, options?: RequestInit) {
  const url = `${API_URL}${path}`;
  console.log('API Fetching:', url);
  
  try {
    const res = await fetch(url, {
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    const contentType = res.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');
    
    let data: any;
    const text = await res.text();

    if (isJson && text) {
      try {
        data = JSON.parse(text);
      } catch (e) {
        console.error('Failed to parse JSON response:', text);
        data = { error: 'Invalid JSON response from server' };
      }
    } else {
      data = text || {};
    }

    if (!res.ok) {
      console.warn(`API Request failed: ${res.status} ${res.statusText} for ${path}`);
      const errorMessage = typeof data === 'object' ? (data.error || data.message) : data;
      throw new Error(errorMessage || `API Error: ${res.status}`);
    }

    return data;
  } catch (error: any) {
    console.error(`Fetch error for ${path}:`, error);
    // Log more context for the developer
    if (typeof window !== 'undefined') {
      console.log('Current Page:', window.location.href);
      console.log('Target API:', API_URL);
    }
    throw error;
  }
}


