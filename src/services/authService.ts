import api from './api';
import { User } from '../types/models';

export interface LoginResponse {
    token: string;
    user: User;
}

export interface RegisterResponse {
    token: string;
    user: User;
}

export const authService = {
    login: (email: string, password: string): Promise<LoginResponse> =>
        api.post<LoginResponse>('/auth/login', { email, password }).then(res => res.data),

    register: (username: string, email: string, password: string): Promise<RegisterResponse> =>
        api.post<RegisterResponse>('/auth/register', { username, email, password }).then(res => res.data),

    verifyToken: (): Promise<User> =>
        api.get<User>('/auth/verify').then(res => res.data),

    logout: (): Promise<void> =>
        api.post('/auth/logout'),
};
