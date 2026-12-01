import type { Database } from '../lib/database.types';

export type ApiError = {
  message: string;
  code?: string;
};

export type Member = Database['public']['Tables']['members']['Row'];
