const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const btnGerar = document.getElementById('gerar');
const inputAltura = document.getElementById('altura');
const inputPontos = document.getElementById('pontos');

function ajustarCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function desenharSierpinski(altura, numPontos) {
    const largura = canvas.width;
    const alturaCanvas = canvas.height;

    // Limpa o canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, largura, alturaCanvas);

    // Centro da tela
    const cx = largura / 2;
    const cy = alturaCanvas / 2;

    // Vértices do triângulo equilátero centralizados
    const lado = (2 * altura) / Math.sqrt(3);

    const topo = { x: cx, y: cy - altura / 2 };
    const esq  = { x: cx - lado / 2, y: cy + altura / 2 };
    const dir  = { x: cx + lado / 2, y: cy + altura / 2 };

    const vertices = [topo, esq, dir];

    // Ponto inicial no centro
    let x = cx;
    let y = cy;

    // Buffer de imagem para performance
    const imgData = ctx.createImageData(largura, alturaCanvas);
    const data = imgData.data;

    // Fundo preto
    for (let i = 0; i < data.length; i += 4) {
        data[i] = 0;
        data[i + 1] = 0;
        data[i + 2] = 0;
        data[i + 3] = 255;
    }

    // Pinta um pixel com matiz (hue) aleatório via HSL -> RGB
    function pintarPixelHSL(px, py) {
        px = Math.floor(px);
        py = Math.floor(py);
        if (px < 0 || px >= largura || py < 0 || py >= alturaCanvas) return;

        const idx = (py * largura + px) * 4;

        // Matiz aleatório; saturação alta; luminosidade variando um pouco
        const h = Math.random() * 360;          // 0..360
        const s = 1.0;                          // saturação máxima
        const l = 0.5 + Math.random() * 0.2;    // 0.5..0.7

        // Conversão HSL -> RGB
        const c = (1 - Math.abs(2 * l - 1)) * s;
        const x1 = c * (1 - Math.abs(((h / 60) % 2) - 1));
        const m = l - c / 2;

        let r, g, b;
        if (h < 60)       { r = c;  g = x1; b = 0;  }
        else if (h < 120) { r = x1; g = c;  b = 0;  }
        else if (h < 180) { r = 0;  g = c;  b = x1; }
        else if (h < 240) { r = 0;  g = x1; b = c;  }
        else if (h < 300) { r = x1; g = 0;  b = c;  }
        else              { r = c;  g = 0;  b = x1; }

        data[idx]     = Math.floor((r + m) * 255);
        data[idx + 1] = Math.floor((g + m) * 255);
        data[idx + 2] = Math.floor((b + m) * 255);
        data[idx + 3] = 255;
    }

    // Jogo do caos
    for (let i = 0; i < numPontos; i++) {
        const v = vertices[Math.floor(Math.random() * 3)];
        x = (x + v.x) / 2;
        y = (y + v.y) / 2;

        pintarPixelHSL(x, y);
    }

    ctx.putImageData(imgData, 0, 0);
}

function gerar() {
    ajustarCanvas();
    const altura = parseInt(inputAltura.value, 10) || 500;
    const pontos = parseInt(inputPontos.value, 10) || 200000;
    desenharSierpinski(altura, pontos);
}

btnGerar.addEventListener('click', gerar);

window.addEventListener('resize', () => {
    ajustarCanvas();
});

window.addEventListener('load', gerar);