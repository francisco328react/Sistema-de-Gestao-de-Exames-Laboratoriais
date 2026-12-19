export interface Agendamento {
    id: number;
    dataHora: string;
    paciente: { id: string, name: string | null};
    exame: { id: string, nome: string };
    medico: { id: string, name: string } | null;
}