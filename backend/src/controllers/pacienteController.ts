import { Request, Response } from "express";
import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

export async function cadastrarPaciente(req: Request, res: Response): Promise<void> {
   
    const userId = (req.user as any)?.userId;

    if(!userId) {
        res.status(401).json({ error: "Usuário não autenticado" });
        return
    }

    const { cpf, dataNasc, telefone, endereco, name } = req.body;

    if(!cpf || !dataNasc || !telefone || !endereco) {
        res.status(401).json({ error: "Preencha todos os campos obrigatorios" });
        return
    }

    const nascimento = new Date(dataNasc);

    if(isNaN(nascimento.getTime())) {
        res.status(400).json({ error: "Data de nascimento inválida" });
        return
    }

    try {
        const paciente = await prisma.paciente.create({
            data: {
                cpf,
                dataNasc: nascimento,
                telefone,
                endereco,
                name,
                userId,
            },
        });

        res.status(201).json(paciente);
        return
    } catch (error: any) {

        if(error?.code === 'P2002') {
            res.status(409).json({ error: "Paciente já cadastrado" });
            return
        }

        res.status(500).json({ error: "Erro interno ao cadastrar paciente" });
        return
    }
}

export async function getPaciente(req: Request, res: Response): Promise<void> {
    try {

        const userId = (req.user as any)?.userId;

        if (!req.user) {
            res.status(401).json({ error: "Usuário não autenticado" });
            return
        }
        
        const { name, cpf, telefone, dataNasc, dataInicio, dataFim, endereco, orderByName } = req.query;
        //console.log("Buscando paciente do userId:", userId);

        let dataNascFiltro: any = undefined;

        if(dataNasc) {
            dataNascFiltro = new Date(dataNasc as string);
        }else if(dataInicio && dataFim) {
            dataNascFiltro = {
                gte: new Date(dataInicio as string),
                lte: new Date(dataFim as string),
            };
        }

        let orderBy: any = { createdAt: 'desc' };

        if(orderByName === 'asc' || orderByName === 'desc') {
            orderBy = { name: orderByName };
        }

        const pacientes = await prisma.paciente.findMany({ 
            where: { 
                userId,
                name: name ? { contains: String(name), mode: 'insensitive' } : undefined,
                cpf: cpf ? String(cpf) : undefined,
                telefone: telefone ? { contains: String(telefone), mode: 'insensitive' } : undefined,
                endereco: endereco ? { contains: String(endereco), mode: 'insensitive' } : undefined,
                dataNasc: dataNascFiltro,
            },
            orderBy
        });

        //console.log("Paciente encontrado:", paciente);
        res.status(200).json(pacientes);
        return
    } catch (error: any) {

        if(error?.code === 'P2002') {
            res.status(409).json({ error: "Paciente já cadastrado" });
            return
        }

        console.error("Erro ao buscar paciente", error);
        res.status(500).json({ error: "Erro interno ao buscar paciente" });
        return
    }
}

export async function atualizarPaciente(req: Request, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const userId = (req.user as any)?.userId;
        const { name, cpf, dataNasc, telefone, endereco } = req.body ?? {};

        const pacienteExiste = await prisma.paciente.findUnique({ where: { id } });

        if(!pacienteExiste || pacienteExiste.userId !== userId) {
            res.status(404).json({ error: "Paciente não encontrado ou não autorizado" });
            return
        }

        const pacienteAtualizado = await prisma.paciente.update({
            where: { id },
            data: {
                name,
                cpf,
                dataNasc: dataNasc ? new Date(dataNasc) : undefined,
                telefone,
                endereco,
            },
        });

        res.status(200).json(pacienteAtualizado);
        return
    } catch (error: any) {

        if(error?.code === 'P2002') {
            res.status(409).json({ error: "Paciente já cadastrado" });
            return
        }

        if(error?.name === 'PrismaClientValidationError') {
            res.status(400).json({ error: "Dados inválidos para atualização do paciente" });
            return
        }

        console.error("Erro ao autalizar paciente:", error);
        res.status(500).json({ error: "Erro interno ao autalizar paciente" });
        return
    }
}

export async function deletarPaciente(req: Request, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const userId = (req.user as any)?.userId;

        const paciente = await prisma.paciente.findUnique({ where: { id } });

        if(!paciente || paciente.userId !== userId) {
            res.status(404).json({ error: "Paciente não encontrado ou não autorizado" });
            return
        }

        await prisma.paciente.delete({ where: { id } });

        res.status(200).json({ error: "Paciente deletado com sucesso" });
    } catch (error: any) {

        if(error?.code === 'P2003') {
            res.status(409).json({ error: "Paciente possui exames ou agendamentos e não pode ser deletado" });
            return
        }

        console.error("Erro ao deletar paciente:", error);
        res.status(500).json({ error: "Erro interno ao deletar paciente" });
        return
    }
}