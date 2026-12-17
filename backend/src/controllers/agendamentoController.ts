import { Request, Response } from "express";
import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

export async function createAgendamento(req: Request, res: Response): Promise<void> {
    const { dataHora, pacienteId, exameId, medicoId } = req.body ?? {};

    if(!dataHora || !pacienteId || !exameId || !medicoId) {
        res.status(400).json({ message: "Todos os campos são obrigatórios" });
        return;
    }

    const data = new Date(dataHora);

    if(isNaN(data.getTime())) {
        res.status(400).json({ message: "Data e hora inválidas" });
        return;
    }

    if(data.getTime() < Date.now()) {
        res.status(400).json({ message: "Data e hora já passadas" });
        return;
    }

    try {
        const exiateAgendamento = await prisma.agendamento.findFirst({
            where: {
                dataHora: data,
                OR: [
                    { exameId },
                    { pacienteId },
                    ...(medicoId ? [{ medicoId }] : []),
                ],
            },
        });

        if(exiateAgendamento) {
            res.status(400).json({ message: "Horário indisponível para esse exame, paciente ou médico" });
            return
        }

        const [paciente, exame, medico] = await Promise.all([
            prisma.paciente.findUnique({ where: { id: pacienteId } }),
            prisma.exame.findUnique({ where: { id: exameId } }),
            prisma.medico.findUnique({ where: { id: medicoId } }),
        ]);

        if(!paciente) {
            res.status(400).json({ message: "Paciente não encontrado" });
            return
        }

        if(!exame) {
            res.status(400).json({ message: "Exame não encontrado" });
            return
        }

        if(!medico) {
            res.status(400).json({ message: "Médico não encontrado" });
            return
        }

        const agendamento = await prisma.agendamento.create({
            data: {
                dataHora: data,
                pacienteId,
                exameId,
                medicoId,
            },
            include: {
                paciente: true,
                exame: true,
                medico: true,
            },
        });

        res.status(201).json(agendamento);
        return
    } catch (error: any) {
        console.error("Erro ao criar agendamento:", error);
        
        if(error?.code === 'P2003') {
            res.status(400).json({ message: "Paciente, exame ou médico não encontrado" });
            return
        }

        if(error?.name == 'PrismaClientValidationError') {
            res.status(400).json({ message: "Dados inválidos para criação do agendamento" });
            return
        }

        res.status(500).json({ message: "Erro ao criar agendamento" });
        return
    }
}

export async function getAllAgendamentos(req: Request, res: Response): Promise<void> {
    try {
        const agendamentos = await prisma.agendamento.findMany({
            include: {
                paciente: true,
                exame: true,
                medico: true,
            },
        });

        res.json(agendamentos);
        return
    } catch (error) {
        console.error("Erro ao buscar agendamentos", error);
        res.status(500).json({ message: "Erro ao buscar agendamentos" });
        return
    }
}

export async function getAgendamentoById(req: Request, res: Response): Promise<void> {
    const { id } = req.params;

    try {
        const agendamento = await prisma.agendamento.findUnique({
            where: { id },
            include: {
                paciente: true,
                exame: true,
                medico: true
            },
        });

        if(!agendamento) {
            res.status(400).json({ message: "Agendamento não encontrado" });
            return
        }

        res.json(agendamento);
        return
    } catch (error) {
        console.error("Erro ao buscar agendamento", error);
        res.status(500).json({ message: "Erro ao buscar agendamento" });
        return
    }
}

export async function updateAgendamento(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const { dataHora, pacienteId, exameId, medicoId } = req.body;

    try {
        const existeAgendamento = await prisma.agendamento.findFirst({
            where: {
                dataHora: new Date(dataHora),
                exameId,
                NOT: { id },
            },
        });

        if(existeAgendamento) {
            res.status(400).json({ message: "Novo horário indisponível" });
            return
        }

        const agendamento = await prisma.agendamento.update({
            where: { id },
            data: {
                dataHora: new Date(dataHora),
                pacienteId,
                exameId,
                medicoId,
            },
        });

        res.json(agendamento);
        return
    } catch (error) {
        console.error("Erro ao atualizar agendamento:", error);
        res.status(500).json({ message: "Erro ao atualizar agendamento" });
        return
    }
}

export async function deleteAgendamento(req: Request, res: Response): Promise<void> {
    const { id } = req.params;

    try {
        await prisma.agendamento.delete({ where: { id } });

        res.json({ message: "Agendamento deletado com sucesso" });
        return
    } catch (error) {
        console.error("Erro ao deletar agendamento", error);
        res.status(500).json({ message: "Erro ao deletar agendamento" });
        return
    }
}