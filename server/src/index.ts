import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import { 
  createDocumentInputSchema,
  updateDocumentContentInputSchema,
  createDocumentOperationInputSchema,
  getDocumentOperationsSinceInputSchema,
  createUserSessionInputSchema,
  updateUserSessionInputSchema
} from './schema';

// Import handlers
import { createDocument } from './handlers/create_document';
import { getDocument } from './handlers/get_document';
import { updateDocumentContent } from './handlers/update_document_content';
import { createDocumentOperation } from './handlers/create_document_operation';
import { getDocumentOperationsSince } from './handlers/get_document_operations_since';
import { createUserSession } from './handlers/create_user_session';
import { updateUserSession } from './handlers/update_user_session';
import { getActiveUsers } from './handlers/get_active_users';
import { disconnectUserSession } from './handlers/disconnect_user_session';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Document operations
  createDocument: publicProcedure
    .input(createDocumentInputSchema)
    .mutation(({ input }) => createDocument(input)),

  getDocument: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getDocument(input.id)),

  updateDocumentContent: publicProcedure
    .input(updateDocumentContentInputSchema)
    .mutation(({ input }) => updateDocumentContent(input)),

  // Real-time collaboration operations
  createDocumentOperation: publicProcedure
    .input(createDocumentOperationInputSchema)
    .mutation(({ input }) => createDocumentOperation(input)),

  getDocumentOperationsSince: publicProcedure
    .input(getDocumentOperationsSinceInputSchema)
    .query(({ input }) => getDocumentOperationsSince(input)),

  // User session management
  createUserSession: publicProcedure
    .input(createUserSessionInputSchema)
    .mutation(({ input }) => createUserSession(input)),

  updateUserSession: publicProcedure
    .input(updateUserSessionInputSchema)
    .mutation(({ input }) => updateUserSession(input)),

  getActiveUsers: publicProcedure
    .input(z.object({ documentId: z.number() }))
    .query(({ input }) => getActiveUsers(input.documentId)),

  disconnectUserSession: publicProcedure
    .input(z.object({ userId: z.string(), documentId: z.number() }))
    .mutation(({ input }) => disconnectUserSession(input.userId, input.documentId)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();