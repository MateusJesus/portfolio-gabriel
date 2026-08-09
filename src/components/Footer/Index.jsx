import { Box, Typography, Chip, Paper, Divider } from "@mui/material";

export default function FooterMui() {
    const especializacoes = [
        "Grad. Ambiental / San. Ambiental",
        "Eng. Sanitária e Ambiental",
        "Esp. Eng. Segurança do Trabalho (Ênfase Perícia Trabalhista)",
        "Esp. Perícia Criminal",
        "Esp. Trabalho e Ergonomia",
        "Esp. Saúde Mental",
        "Esp. Psicologia do Trabalho",
        "Psicanálise",
        "Psicoterapia e Psicopatologia do Adolescente",
        "Esp. Nutrição e Saúde",
    ];

    return (
        <Box component="footer" className=" w-full">
            <Paper elevation={0} className="border-t border-slate-200 bg-slate-50 p-6 md:p-8">
                <div className="mx-auto mb-6 flex max-w-5xl flex-col gap-6 md:flex-row md:items-start md:justify-between">

                    {/* Dados Pessoais e Registros */}
                    <div className="flex flex-col gap-2 md:w-1/3">
                        <Typography variant="caption" className="font-semibold uppercase tracking-wider text-slate-400">
                            Responsável Técnica
                        </Typography>

                        <Typography variant="h6" component="h3" className="font-bold text-slate-800">
                            Perita Roseli Lopes Vidal
                        </Typography>

                        <div className="mt-2 flex flex-col gap-1 text-xs text-slate-600">
                            <span><strong>CRQ:</strong> 14200216-AM</span>
                            <span><strong>CREA:</strong> 135589/D-PR</span>
                            <span><strong>CNP:</strong> 017964</span>
                        </div>
                    </div>

                    <Divider orientation="vertical" flexItem className="hidden md:block" />

                    {/* Formação / Especializações */}
                    <div className="flex flex-col gap-3 md:w-2/3">
                        <Typography variant="caption" className="font-semibold uppercase tracking-wider text-slate-400">
                            Qualificação Profissional
                        </Typography>

                        <div className="flex flex-wrap gap-2">
                            {especializacoes.map((espec, index) => (
                                <Chip
                                    key={index}
                                    label={espec}
                                    size="small"
                                    variant="outlined"
                                    className="border-slate-300 bg-white text-slate-700 text-[11px] font-medium"
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <Divider />
                <Typography variant="body2" color="text.secondary" align="center" className="text-xs pt-7">
                    © {new Date().getFullYear()} • Desenvolvido por <a className="no-underline hover:underline" href="http://mateusjesus.dev.br" target="_blank" rel="noopener noreferrer">Mateus de Jesus Ferraz</a>
                </Typography>
            </Paper>
        </Box>
    );
}