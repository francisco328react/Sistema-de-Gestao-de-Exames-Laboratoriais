import puppeteer from "puppeteer";

function escapeHtml(texto: string): string {
    return texto
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export async function gerarLaudoPDF(dados: {
    paciente: string,
    exame: string,
    resultado: string,
    laudo: string,
    data: Date,
}) {
    const html = `
        <html>
            <head>
                <meta charset="utf-8" />
                <style>
                body { font-family: Arial; padding: 20px; }
                h1 { color: #333; }
                .info { margin-top: 20px; }
                .texto { white-space: pre-wrap; }
                </style>
            </head>
            <body>
                <h1>Laudo Médico</h1>
                <div class="info">
                <p><strong>Paciente:</strong> ${escapeHtml(dados.paciente)}</p>
                <p><strong>Exame:</strong> ${escapeHtml(dados.exame)}</p>
                <p><strong>Data do exame:</strong> ${dados.data.toLocaleDateString("pt-BR")}</p>
                <p><strong>Resultado:</strong></p>
                <p class="texto">${escapeHtml(dados.resultado)}</p>
                <p><strong>Laudo:</strong></p>
                <p class="texto">${escapeHtml(dados.laudo)}</p>
                </div>
            </body>
        </html>
    `;

    const browser = await puppeteer.launch();

    try {
        const page = await browser.newPage();
        await page.setJavaScriptEnabled(false);
        await page.setContent(html, { waitUntil: "domcontentloaded" });

        return await page.pdf({
            format: 'A4',
            printBackground: true,
        });
    } finally {
        await browser.close();
    }
}