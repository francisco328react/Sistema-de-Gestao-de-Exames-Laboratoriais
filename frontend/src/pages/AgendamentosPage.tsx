import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import type { Agendamento } from "../types/agendamento";
import { getErrorMessage } from "../utils/getErrorMessage";

export function AgendamentosPage() {
    const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        const buscarAgendamentos = async () => {
            try {
                const { data } = await api.get<Agendamento[]>("/agendamento");
                setAgendamentos(data);
            } catch (error) {
                setErro(getErrorMessage(error, "Erro ao buscar agendamentos"));
            } finally {
                setCarregando(false);
            }
        };

        buscarAgendamentos();
    }, []);

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-semibold">Exames Agendados</h1>
                <Link to="/dashboard" className="text-blue-600 hover:underline">
                    Voltar ao início
                </Link>
            </div>

            {carregando && <p>Carregando...</p>}

            {erro && (
                <p className="p-3 rounded bg-red-100 text-red-700">{erro}</p>
            )}

            {!carregando && !erro && agendamentos.length === 0 && (
                <p>Nenhum exame agendado</p>
            )}

            {!carregando && !erro && agendamentos.length > 0 && (
                <table className="w-full table-auto border border-gray-300 rounded-xl overflow-hidden">
                    <thead>
                        <tr className="bg-gray-200 text-left">
                            <th className="p-3">Paciente</th>
                            <th className="p-3">Médico</th>
                            <th className="p-3">Exame</th>
                            <th className="p-3">Data</th>
                        </tr>
                    </thead>
                    <tbody>
                        {agendamentos.map((agend) => (
                            <tr key={agend.id} className="border-t hover:bg-gray-100">
                                <td className="p-3">{agend.paciente.name ?? "—"}</td>
                                <td className="p-3">{agend.medico?.name ?? "—"}</td>
                                <td className="p-3">{agend.exame.nome}</td>
                                <td className="p-3">{new Date(agend.dataHora).toLocaleString("pt-BR")}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}