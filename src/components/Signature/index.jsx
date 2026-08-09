import React, { useRef } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { Box, Button, Paper, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import TouchAppIcon from '@mui/icons-material/TouchApp';
import GestureIcon from '@mui/icons-material/Gesture';
import { CheckCircleOutlineOutlined } from '@mui/icons-material';

function Signature({ onSave }) {

    const sigCanvas = useRef({});

    const limpar = () => sigCanvas.current.clear();

    const trimCanvas = (canvas) => {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        let top = height, bottom = 0, left = width, right = 0;
        let found = false;

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const alpha = data[(y * width + x) * 4 + 3];
                if (alpha > 0) { // Se o pixel não for transparente
                    if (x < left) left = x;
                    if (x > right) right = x;
                    if (y < top) top = y;
                    if (y > bottom) bottom = y;
                    found = true;
                }
            }
        }

        if (!found) return canvas;

        const trimmedWidth = right - left + 1;
        const trimmedHeight = bottom - top + 1;
        const trimmedCanvas = document.createElement('canvas');
        trimmedCanvas.width = trimmedWidth;
        trimmedCanvas.height = trimmedHeight;

        trimmedCanvas
            .getContext('2d')
            .drawImage(canvas, left, top, trimmedWidth, trimmedHeight, 0, 0, trimmedWidth, trimmedHeight);

        return trimmedCanvas;
    };

    const salvar = () => {
        if (sigCanvas.current.isEmpty()) return;

        // Pega o elemento canvas nativo
        const rawCanvas = sigCanvas.current.getCanvas();

        // Recorta a imagem manualmente
        const trimmedCanvas = trimCanvas(rawCanvas);

        // Exporta como PNG transparente
        const assinatura = trimmedCanvas.toDataURL("image/png");

        onSave(assinatura);
    };

    return (
        // Paper do MUI estruturando o card, mas estilizado com classes Tailwind
        <Box
            elevation={3}
            className="flex flex-col items-center justify-center rounded-2xl flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 w-full"
        >
            <Typography
                variant="subtitle1"
                className="w-full flex justify-between text-slate-600 font-semibold tracking-wide uppercase mb-4 text-sm"
            >
                Assinatura Eletrônica
                <Button
                    variant="contained"
                    size='small'
                    color="error"
                    onClick={limpar}
                    startIcon={<DeleteIcon />}
                    className="py-2.5 border-rose-200 hover:bg-rose-50 text-rose-600 capitalize font-medium"
                >
                    Limpar
                </Button>
            </Typography>

            {/* Container do Canvas usando utilitários do Tailwind */}
            <div className="bg-white border-2 border-dashed border-slate-300 rounded-xl overflow-hidden cursor-crosshair hover:border-blue-400 transition-colors duration-200">
                <SignatureCanvas
                    ref={sigCanvas}
                    penColor="#1e293b"
                    onEnd={salvar}
                    canvasProps={{
                        width: Math.min(window.innerWidth - 110, 500),
                        height: 200,
                        className: 'h-50 bg-white'
                    }}
                />
            </div>
            <Box
                className="bg-white w-full  bg-slate-50 border border-slate-200 rounded-xl p-4"
            >
                <Typography
                    variant="subtitle1"
                    className="font-bold text-slate-700 mb-3"
                >
                    Como assinar
                </Typography>

                <div className="space-y-3">

                    <div className="flex items-start gap-3">
                        <TouchAppIcon
                            color="primary"
                            fontSize="small"
                        />

                        <Typography
                            variant="body2"
                            className="text-slate-600"
                        >
                            Utilize o <strong>dedo</strong> (celular/tablet) ou o
                            <strong> mouse</strong> (computador) para desenhar sua
                            assinatura dentro da área acima.
                        </Typography>
                    </div>

                    <div className="flex items-start gap-3">
                        <GestureIcon
                            color="primary"
                            fontSize="small"
                        />

                        <Typography
                            variant="body2"
                            className="text-slate-600"
                        >
                            Assine da forma mais parecida possível com sua assinatura
                            habitual.
                        </Typography>
                    </div>

                    <div className="flex items-start gap-3">
                        <CheckCircleOutlineOutlined
                            color="success"
                            fontSize="small"
                        />

                        <Typography
                            variant="body2"
                            className="text-slate-600"
                        >
                            Caso cometa algum erro, clique em
                            <strong> "Limpar"</strong> e faça uma nova assinatura.
                        </Typography>
                    </div>

                </div>
            </Box>

        </Box>
    );
}

export default Signature;
