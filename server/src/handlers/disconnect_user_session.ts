import { type UserSession } from '../schema';

export const disconnectUserSession = async (userId: string, documentId: number): Promise<UserSession | null> => {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is marking a user session as inactive when they disconnect.
    // It should set is_active to false and update the last_seen timestamp.
    // This ensures proper cleanup when users leave the document editing session.
    return Promise.resolve(null);
};