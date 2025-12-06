// src/services/folderService.ts
import api from './api';
import { Folder } from '../stores/FolderStore';

export const folderService = {
    getAllFolders: async (): Promise<Folder[]> => {
        try {
            const response = await api.get<Folder[]>('/folders');
            return response.data;
        } catch (error) {
            console.warn('⚠️ API call failed, using mock data:', error);

            // ✅ Return mock data for development
            return [
                {
                    id: '1',
                    userId: 'user1',
                    name: 'Work Projects',
                    description: 'Work-related links and resources',
                    parentFolderId: null,
                    color: '#1976d2',
                    createdAt: new Date('2024-10-15T10:00:00'),
                    updatedAt: new Date('2024-10-20T15:30:00'),
                },
                {
                    id: '2',
                    userId: 'user1',
                    name: 'Personal',
                    description: 'Personal bookmarks',
                    parentFolderId: null,
                    color: '#2e7d32',
                    createdAt: new Date('2024-10-10T09:00:00'),
                    updatedAt: new Date('2024-10-25T11:20:00'),
                },
                {
                    id: '3',
                    userId: 'user1',
                    name: 'Learning Resources',
                    description: 'Tutorial and learning materials',
                    parentFolderId: null,
                    color: '#ed6c02',
                    createdAt: new Date('2024-10-05T14:00:00'),
                    updatedAt: new Date('2024-10-28T09:15:00'),
                },
            ];
        }
    },

    createFolder: async (name: string, parentFolderId?: string): Promise<Folder> => {
        try {
            const response = await api.post<Folder>('/folders', {
                name,
                parentFolderId: parentFolderId || null
            });
            return response.data;
        } catch (error) {
            console.warn('⚠️ API call failed, creating mock folder:', error);

            // ✅ Generate mock folder for development
            const colors = ['#1976d2', '#2e7d32', '#ed6c02', '#d32f2f', '#7b1fa2', '#0288d1'];
            const newFolder: Folder = {
                id: `folder-${Date.now()}`,
                userId: 'user1',
                name,
                description: '',
                parentFolderId: parentFolderId || null,
                color: colors[Math.floor(Math.random() * colors.length)],
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 500));

            return newFolder;
        }
    },

    updateFolder: async (folderId: string, data: Partial<Folder>): Promise<Folder> => {
        try {
            const response = await api.put<Folder>(`/folders/${folderId}`, data);
            return response.data;
        } catch (error) {
            console.warn('⚠️ API call failed for update:', error);
            throw error;
        }
    },

    deleteFolder: async (folderId: string): Promise<void> => {
        try {
            await api.delete(`/folders/${folderId}`);
        } catch (error) {
            console.warn('⚠️ API call failed for delete:', error);
            throw error;
        }
    },

    getFolderById: async (folderId: string): Promise<Folder> => {
        try {
            const response = await api.get<Folder>(`/folders/${folderId}`);
            return response.data;
        } catch (error) {
            console.warn('⚠️ API call failed:', error);
            throw error;
        }
    },
};