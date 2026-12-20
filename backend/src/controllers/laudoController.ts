import { Request, Response } from "express";
import { gerarLaudoPDF } from "../services/pdfService";
import { prisma } from "../lib/prisma";

export async function downloadLaudo(req: Request, res: Response): Promise<void> {
    const id = String(req.params.id);

    try {
        const exame = await prisma.exame.findUnique({
            where: { id },
            include: { paciente: true },
        });

        if(!exame) {
            res.status(404).json({ message: "Exame não encontrado" });
            return
        }

        if(!exame.laudo) {
            res.status(404).json({ message: "O laudo deste exame ainda não foi lançado" });
            return
        }

        const pdfBuffer = await gerarLaudoPDF({
            paciente: exame.paciente.name ?? "Paciente não identificado",
            exame: exame.nome,
            resultado: exame.resultado,
            laudo: exame.laudo,
            data: exame.data,
        });

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="laudo_${exame.id}.pdf"`,
        });

        res.send(Buffer.from(pdfBuffer));
        return
    } catch (error) {
        console.error("Erro ao gerar PDF:", error);
        res.status(500).json({ message: "Erro ao gerar PDF" });
        return
    }
}

export async function getLaudos(req: Request, res: Response): Promise<void> {
    try {
        const laudo = await prisma.laudo.findMany({
            include: {
                agendamento: {
                    include: {
                        paciente: true,
                        medico: true,
                        exame: true,
                    }
                }
            },
            orderBy: { criadoEm: "desc" }
        });

        res.json(laudo);
        return
    } catch (error) {
        console.error("Erro ao buscar laudo:", error);
        res.status(500).json("Erro ao buscar laudo");
        return
    }
}