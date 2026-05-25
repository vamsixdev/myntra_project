const rawApiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_URL = rawApiUrl.replace(/\/+$/, '');
export const BACKEND_URL = API_URL.endsWith('/api')
  ? API_URL.slice(0, -4)
  : API_URL;
