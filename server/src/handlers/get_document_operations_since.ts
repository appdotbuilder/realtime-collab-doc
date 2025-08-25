import { type GetDocumentOperationsSinceInput, type DocumentOperation } from '../schema';

export const getDocumentOperationsSince = async (input: GetDocumentOperationsSinceInput): Promise<DocumentOperation[]> => {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is fetching all document operations since a specific timestamp.
    // This is used by clients to get all changes that happened while they were disconnected
    // or to synchronize with the latest document state.
    return Promise.resolve([]);
};