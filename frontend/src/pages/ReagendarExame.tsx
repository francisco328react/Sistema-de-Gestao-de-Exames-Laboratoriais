import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import type { Agendamento } from "../types/agendamento";
import { getErrorMessage } from "../utils/getErrorMessage";

type Feedback = { tipo: "sucesso" | "erro"; texto: string } | null;

export function ReagendamentoExame() {
    const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
    const [novosHorarios, setNovosHorarios] = useState<Record<number, string>>({});
    const [carregando, setCarregando] = useState(true);
    const [salvandoId, setSalvandoId] = useState<number | null>(null);
    const [feedback, setFeedback] = useState<Feedback>(null);

    // Menor data permitida no campo (agora, no horário local)
    const minimo = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16);

    const buscarAgendamentos = useCallback(async () => {
        try {
            const { data } = await api.get<Agendamento[]>("/agendamento");
            setAgendamentos(data);
        } catch (error) {
            setFeedback({ tipo: "erro", texto: getErrorMessage(error, "Erro ao buscar agendamentos") });
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        buscarAgendamentos();
    }, [buscarAgendamentos]);

    const handleReagendar = async (id: number) => {
        const novoHorario = novosHorarios[id];

        if(!novoHorario) {
            setFeedback({ tipo: "erro", texto: "Escolha a nova data e hora" });
            return
        }

        setSalvandoId(id);
        setFeedback(null);

        try {
            await api.put(`/agendamento/${id}`, {
                dataHora: new Date(novoHorario).toISOString(),
            });

            setFeedback({ tipo: "sucesso", texto: "Exame reagendado com sucesso" });
            setNovosHorarios((atual) => ({ ...atual, [id]: "" }));
            await buscarAgendamentos();
        } catch (error) {
            setFeedback({ tipo: "erro", texto: getErrorMessage(error, "Erro ao reagendar") });
        } finally {
            setSalvandoId(null);
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-semibold">Reagendar Exames</h1>
                <Link to="/dashboard" className="text-blue-600 hover:underline">
                    Voltar ao início
                </Link>
            </div>

            {feedback && (
                <p
                    className={`p-3 rounded mb-4 ${
                        feedback.tipo === "sucesso"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}
                >
                    {feedback.texto}
                </p>
            )}

            {carregando && <p>Carregando...</p>}

            {!carregando && agendamentos.length === 0 && !feedback && (
                <p>Nenhum exame agendado</p>
            )}

            {agendamentos.map((reag) => (
                <div key={reag.id} className="border p-4 rounded-lg mb-4 shadow">
                    <p><strong>Paciente:</strong> {reag.paciente.name ?? "—"}</p>
                    <p><strong>Exame:</strong> {reag.exame.nome}</p>
                    <p><strong>Médico:</strong> {reag.medico?.name ?? "—"}</p>
                    <p>
                        <strong>Agendado para:</strong>{" "}
                        {new Date(reag.dataHora).toLocaleString("pt-BR")}
                    </p>

                    <input
                        type="datetime-local"
                        min={minimo}
                        value={novosHorarios[reag.id] || ""}
                        onChange={(e) =>
                            setNovosHorarios({ ...novosHorarios, [reag.id]: e.target.value })
                        }
                        className="mt-2 border rounded px-2 py-1"
                    />

                    <button
                        onClick={() => handleReagendar(reag.id)}
                        disabled={!novosHorarios[reag.id] || salvandoId === reag.id}
                        className="ml-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {salvandoId === reag.id ? "Reagendando..." : "Reagendar"}
                    </button>
                </div>
            ))}
        </div>
    );
}