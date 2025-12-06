export interface User {
    id: string;
    username: string;
    email: string;
    createdAt: Date;
}

export interface Folder {
    id: string;
    userId: string;
    name: string;
    description?: string;
    parentFolderId: string | null;
    color?: string;
    createdAt: Date;
    updatedAt: Date;
    children?: Folder[];
}

export interface Link {
    id: string;
    userId: string;
    folderId: string;
    url: string;
    title: string;
    description?: string;
    thumbnail?: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}