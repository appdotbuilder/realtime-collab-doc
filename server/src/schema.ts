import { z } from 'zod';

// Document schema
export const documentSchema = z.object({
  id: z.number(),
  title: z.string(),
  content: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Document = z.infer<typeof documentSchema>;

// Document operation schema for real-time collaboration
export const documentOperationSchema = z.object({
  id: z.number(),
  document_id: z.number(),
  operation_type: z.enum(['insert', 'delete', 'retain']),
  position: z.number().int().nonnegative(),
  content: z.string().nullable(),
  length: z.number().int().nonnegative().nullable(),
  user_id: z.string(),
  timestamp: z.coerce.date()
});

export type DocumentOperation = z.infer<typeof documentOperationSchema>;

// User session schema for tracking active users
export const userSessionSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  document_id: z.number(),
  cursor_position: z.number().int().nonnegative(),
  is_active: z.boolean(),
  last_seen: z.coerce.date()
});

export type UserSession = z.infer<typeof userSessionSchema>;

// Input schema for creating a document
export const createDocumentInputSchema = z.object({
  title: z.string().min(1),
  content: z.string().optional().default('')
});

export type CreateDocumentInput = z.infer<typeof createDocumentInputSchema>;

// Input schema for updating document content
export const updateDocumentContentInputSchema = z.object({
  document_id: z.number(),
  content: z.string()
});

export type UpdateDocumentContentInput = z.infer<typeof updateDocumentContentInputSchema>;

// Input schema for document operations
export const createDocumentOperationInputSchema = z.object({
  document_id: z.number(),
  operation_type: z.enum(['insert', 'delete', 'retain']),
  position: z.number().int().nonnegative(),
  content: z.string().nullable(),
  length: z.number().int().nonnegative().nullable(),
  user_id: z.string()
});

export type CreateDocumentOperationInput = z.infer<typeof createDocumentOperationInputSchema>;

// Input schema for user session
export const createUserSessionInputSchema = z.object({
  user_id: z.string(),
  document_id: z.number(),
  cursor_position: z.number().int().nonnegative().optional().default(0)
});

export type CreateUserSessionInput = z.infer<typeof createUserSessionInputSchema>;

// Input schema for updating user session
export const updateUserSessionInputSchema = z.object({
  user_id: z.string(),
  document_id: z.number(),
  cursor_position: z.number().int().nonnegative().optional(),
  is_active: z.boolean().optional()
});

export type UpdateUserSessionInput = z.infer<typeof updateUserSessionInputSchema>;

// Input schema for getting document operations since timestamp
export const getDocumentOperationsSinceInputSchema = z.object({
  document_id: z.number(),
  since: z.coerce.date()
});

export type GetDocumentOperationsSinceInput = z.infer<typeof getDocumentOperationsSinceInputSchema>;