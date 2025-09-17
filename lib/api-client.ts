import { Snippet, CreateSnippetRequest } from './types';

const API_BASE = process.env.NODE_ENV === 'production' 
  ? 'https://your-domain.com' 
  : 'http://localhost:3000';

export class ApiClient {
  static async getSnippets(filters?: {
    search?: string;
    language?: string;
    tag?: string;
    favorites?: boolean;
  }): Promise<Snippet[]> {
    const params = new URLSearchParams();
    
    if (filters?.search) params.append('search', filters.search);
    if (filters?.language) params.append('language', filters.language);
    if (filters?.tag) params.append('tag', filters.tag);
    if (filters?.favorites) params.append('favorites', 'true');

    const response = await fetch(`${API_BASE}/api/snippets?${params}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch snippets');
    }
    
    return response.json();
  }

  static async createSnippet(data: CreateSnippetRequest): Promise<Snippet> {
    const response = await fetch(`${API_BASE}/api/snippets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create snippet');
    }

    return response.json();
  }

  static async getSnippet(id: string): Promise<Snippet> {
    const response = await fetch(`${API_BASE}/api/snippets/${id}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch snippet');
    }
    
    return response.json();
  }

  static async updateSnippet(id: string, data: Partial<CreateSnippetRequest>): Promise<Snippet> {
    const response = await fetch(`${API_BASE}/api/snippets/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to update snippet');
    }

    return response.json();
  }

  static async deleteSnippet(id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/api/snippets/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete snippet');
    }
  }
}