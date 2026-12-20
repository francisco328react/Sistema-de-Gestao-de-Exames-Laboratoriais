import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { AuthForm } from "../context/FormContext";
import { register } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/getErrorMessage";

export const Register = () => {
    const navigate = useNavigate();
    const { token } = useAuth();
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    if(token) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleRegister = async (email: string, senha: string, nome?: string) => {
        setErro("");
        setCarregando(true);

        try {
            await register(nome ?? '', email, senha);
            navigate('/login', { state: { sucesso: "Cadastro realizado! Faça login para continuar." } });
        } catch (error) {
            setErro(getErrorMessage(error, "Erro ao cadastrar"));
            setCarregando(false);
        }
    }

    return (
        <AuthForm onSubmit={handleRegister} isLogin={false} erro={erro} carregando={carregando} />
    )
}