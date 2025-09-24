// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
  provider: 'email' | 'google';
  language: 'hi' | 'en';
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserRequest {
  email: string;
  password: string;
  name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface GoogleAuthRequest {
  email: string;
  name: string;
  picture?: string;
}

// Legal Query Types
export interface LegalQuery {
  id: string;
  question: string;
  questionHi?: string;
  category: string;
  language: 'hi' | 'en';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  answer?: string;
  answerHi?: string;
  confidence?: number;
  sources?: string[];
  userId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateLegalQueryRequest {
  question: string;
  category: string;
  language?: 'hi' | 'en';
}

export interface LegalQueryResponse {
  answer: string;
  answerHi?: string;
  confidence: number;
  sources: string[];
}

// Legal Category Types
export interface LegalCategory {
  id: string;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
}

// Legal Document Types
export interface LegalDocument {
  id: string;
  title: string;
  titleHi: string;
  content?: string;
  contentHi?: string;
  type: 'template' | 'form' | 'guide' | 'checklist';
  url?: string;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
}

// FAQ Types
export interface FAQ {
  id: string;
  question: string;
  questionHi: string;
  answer: string;
  answerHi: string;
  category: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

// Legal Resource Types
export interface LegalResource {
  id: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  url: string;
  type: 'article' | 'video' | 'podcast' | 'guide';
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Authentication Types
export interface AuthTokens {
  token: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

// User Preferences Types
export interface UserPreferences {
  language: 'hi' | 'en';
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
}

// Error Types
export interface AppError {
  message: string;
  statusCode: number;
  isOperational?: boolean;
}

// Language Types
export type SupportedLanguage = 'hi' | 'en';

export interface LanguageConfig {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
}

// Theme Types
export type Theme = 'light' | 'dark' | 'system';

// File Upload Types
export interface FileUpload {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  destination: string;
  filename: string;
  path: string;
}

// Search Types
export interface SearchQuery {
  query: string;
  category?: string;
  language?: SupportedLanguage;
  limit?: number;
  offset?: number;
}

export interface SearchResult {
  id: string;
  title: string;
  titleHi?: string;
  description: string;
  descriptionHi?: string;
  type: 'query' | 'document' | 'faq' | 'resource';
  category: string;
  relevanceScore: number;
}
