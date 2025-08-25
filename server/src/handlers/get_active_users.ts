import { type UserSession } from '../schema';

export const getActiveUsers = async (documentId: number): Promise<UserSession[]> => {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is fetching all active user sessions for a specific document.
    // It should return users who are currently editing the document (is_active = true)
    // and have been seen recently (within a reasonable time threshold).
    // This enables showing other active collaborators to the current user.
    return Promise.resolve([]);
};