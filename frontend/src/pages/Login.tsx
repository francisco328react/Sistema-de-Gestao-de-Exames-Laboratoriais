import { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthForm } from "../context/FormContext";
import { login } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/getErrorMessage";

export const Login = () => {
    const { token, login: doLogin } = useAuth();
    const location = useLocation();
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    const sucesso = (location.state as { sucesso?: string } | null)?.sucesso;

    if(token) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleLogin = async (email: string, senha: string) => {
        setErro("");
        setCarregando(true);

        try {
            const { token } = await login(email, senha);
            doLogin(token);
        } catch (error) {
            setErro(getErrorMessage(error, "Falha no login"));
            setCarregando(false);
        }
    }

    return (
        <AuthForm onSubmit={handleLogin} erro={erro} sucesso={sucesso} carregando={carregando} />
    )
}