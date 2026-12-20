import { isAxiosError } from "axios";

export function getErrorMessage(error: unknown, fallback = "Ocorreu um erro inesperado"): string {
    if(isAxiosError(error)) {
        if(!error.response) {
            return "Não foi possível conectar ao servidor"
        }

        if(error.response.status === 403) {
            return "Você não tem permissão para acessar este recurso"
        }

        const data = error.response.data;
        const messagem = data?.message ?? data?.error;

        if(typeof messagem === "string") {
            return messagem;
        }
    }

    return fallback;
}