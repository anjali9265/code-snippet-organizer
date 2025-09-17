export interface Snippet {
  id: string;
  title: string;
  description?: string;
  code: string;
  language: string;
  tags: string[];
  sourceUrl?: string;
  sourcePage?: string;
  createdAt: Date;
  updatedAt: Date;
  isFavorite: boolean;
}

export interface ExtensionMessage {
  type: 'SAVE_SNIPPET' | 'GET_SNIPPETS' | 'SYNC_DATA';
  data?: any;
}

export interface CodeSelection {
  code: string;
  url: string;
  title: string;
  language?: string;
}

export interface CreateSnippetRequest {
  title: string;
  description?: string;
  code: string;
  language: string;
  tags?: string[];
  sourceUrl?: string;
  sourcePage?: string;
  isFavorite?: boolean;
}