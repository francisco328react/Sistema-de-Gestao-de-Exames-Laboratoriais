import { api } from './api';

export async function login(email: string, senha: string) {
    const { data } = await api.post("/login", {email, password: senha})
    return data;
}

export async function register(nome: string, email: string, senha: string) {
    const {data} = await api.post("/register", {name: nome, email, password: senha});
    return data;
}