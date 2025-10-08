const API_BASE_URL = 'https://skills-api-zeta.vercel.app';

class ApiService {
  private baseURL: string
  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }
  async get<T>(endpoint: string): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data
    } catch (error) {
      throw error
    }
  }
}
export const apiService = new ApiService();