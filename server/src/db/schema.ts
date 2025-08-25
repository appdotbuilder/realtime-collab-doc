import { serial, text, pgTable, timestamp, integer, boolean, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enum for operation types
export const operationTypeEnum = pgEnum('operation_type', ['insert', 'delete', 'retain']);

// Documents table
export const documentsTable = pgTable('documents', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content').notNull().default(''),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Document operations table for real-time collaboration tracking
export const documentOperationsTable = pgTable('document_operations', {
  id: serial('id').primaryKey(),
  document_id: integer('document_id').notNull().references(() => documentsTable.id, { onDelete: 'cascade' }),
  operation_type: operationTypeEnum('operation_type').notNull(),
  position: integer('position').notNull(),
  content: text('content'), // Nullable - null for delete/retain operations
  length: integer('length'), // Nullable - used for delete operations to specify length
  user_id: text('user_id').notNull(),
  timestamp: timestamp('timestamp').defaultNow().notNull(),
});

// User sessions table for tracking active users and cursor positions
export const userSessionsTable = pgTable('user_sessions', {
  id: serial('id').primaryKey(),
  user_id: text('user_id').notNull(),
  document_id: integer('document_id').notNull().references(() => documentsTable.id, { onDelete: 'cascade' }),
  cursor_position: integer('cursor_position').notNull().default(0),
  is_active: boolean('is_active').notNull().default(true),
  last_seen: timestamp('last_seen').defaultNow().notNull(),
});

// Relations
export const documentsRelations = relations(documentsTable, ({ many }) => ({
  operations: many(documentOperationsTable),
  userSessions: many(userSessionsTable),
}));

export const documentOperationsRelations = relations(documentOperationsTable, ({ one }) => ({
  document: one(documentsTable, {
    fields: [documentOperationsTable.document_id],
    references: [documentsTable.id],
  }),
}));

export const userSessionsRelations = relations(userSessionsTable, ({ one }) => ({
  document: one(documentsTable, {
    fields: [userSessionsTable.document_id],
    references: [documentsTable.id],
  }),
}));

// TypeScript types for the table schemas
export type Document = typeof documentsTable.$inferSelect;
export type NewDocument = typeof documentsTable.$inferInsert;

export type DocumentOperation = typeof documentOperationsTable.$inferSelect;
export type NewDocumentOperation = typeof documentOperationsTable.$inferInsert;

export type UserSession = typeof userSessionsTable.$inferSelect;
export type NewUserSession = typeof userSessionsTable.$inferInsert;

// Export all tables and relations for proper query building
export const tables = { 
  documents: documentsTable,
  documentOperations: documentOperationsTable,
  userSessions: userSessionsTable
};

export const tableRelations = {
  documentsRelations,
  documentOperationsRelations,
  userSessionsRelations
};