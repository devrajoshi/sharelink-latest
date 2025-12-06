import api from './api';
import { Link } from '../types/models';

export const linkService = {
    getLinksByFolder: (folderId: string) =>
        api.get<Link[]>(`/links/folder/${folderId}`).then(res => res.data),

    createLink: (data: { url: string; folderId: string; description?: string; tags?: string[] }) =>
        api.post<Link>('/links', data).then(res => res.data),

    deleteLink: (linkId: string) =>
        api.delete(`/links/${linkId}`),

    searchLinks: (query: string) =>
        api.get<Link[]>(`/links/search?query=${query}`).then(res => res.data),
};