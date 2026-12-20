import { useState } from "react";
import { Link } from "react-router-dom";

interface AuthFormProps {
    onSubmit: (email: string, senha: string, nome?: string) => void | Promise<void>;
    isLogin?: boolean;
    erro?: string;
    sucesso?: string;
    carregando?: boolean;
}

export const AuthForm = ({ onSubmit, isLogin = true, erro, sucesso, carregando = false }: AuthFormProps) => {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [nome, setNome] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        onSubmit(email, senha, nome);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <form 
                onSubmit={handleSubmit} 
                className="p-6 bg-white shadow-lg rounded-lg w-full max-w-md"
            >
                <h2 className="text-2xl font-bold mb-4 text-center">
                    {isLogin ? 'Login' : 'Cadastro'}
                </h2>

                {sucesso && (
                    <p className="mb-3 p-2 rounded bg-green-100 text-green-700 text-sm">{sucesso}</p>
                )}

                {erro && (
                    <p className="mb-3 p-2 rounded bg-red-100 text-red-700 text-sm">{erro}</p>
                )}

                {!isLogin && (
                    <input 
                        type="text"
                        placeholder="Nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                        autoComplete="name"
                        className="w-full mb-2 p-2 border rounded"
                    />
                )}
                <input 
                    type="email" 
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    className="w-full mb-2 p-2 border rounded"
                />
                <input 
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    className="w-full mb-4 p-2 border rounded"
                />
                <button
                    type="submit"
                    disabled={carregando}
                    className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {carregando ? 'Aguarde...' : isLogin ? 'Entrar' : 'Cadastrar'}
                </button>

                <p className="mt-4 text-center text-sm text-gray-600">
                    {isLogin ? (
                        <>
                            Não tem conta?{" "}
                            <Link to="/cadastro" className="text-blue-600 hover:underline">Cadastre-se</Link>
                        </>
                    ) : (
                        <>
                            Já tem conta?{" "}
                            <Link to="/login" className="text-blue-600 hover:underline">Entrar</Link>
                        </>
                    )}
                </p>
            </form>
        </div>
    );
}