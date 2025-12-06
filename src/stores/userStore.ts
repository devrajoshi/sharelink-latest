import { makeAutoObservable } from 'mobx';
import axios from 'axios';

class UserStore {
    users = [];
    constructor() { makeAutoObservable(this); }
    async fetch() {
        const res = await axios.get('/api/users'); // proxy to backend in dev
        this.users = res.data;
    }
}

export const userStore = new UserStore();
