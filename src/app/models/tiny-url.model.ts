// Defines TypeScript models and API contracts used by the Tiny URL frontend,
// including entity structure, request payloads, and standardized API response format.

export interface TinyUrlModel {
  id: number;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  isPrivate: boolean;
  clicks: number;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  data: T;
}

export interface AddUrlRequest {
  url: string;
  isPrivate: boolean;
}

export interface UpdateUrlRequest {
  url?: string;
  isPrivate?: boolean;
}