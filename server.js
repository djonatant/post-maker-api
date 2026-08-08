const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { createCanvas, loadImage, registerFont } = require('canvas');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, 'generated')));

// Criar pasta para imagens geradas
const outputDir = path.join(__dirname, 'generated');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

// Configuração do multer para upload de imagens
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Apenas arquivos de imagem são permitidos'));
    }
  }
});

// Temas de cores
const THEMES = {
  teal: { bg:"#0f766e", fg:"#ffffff", soft:"#d1fae5", accent:"#d1fae5",
          pillBg:"#d1fae5", pillFg:"#0f766e", tagBg:"#ffffff", tagFg:"#0f766e", blockBg:"#0b5d56" },
  ink:  { bg:"#0f172a", fg:"#ffffff", soft:"#94a3b8", accent:"#5eead4",
          pillBg:"#0f766e", pillFg:"#d1fae5", tagBg:"#0f766e", tagFg:"#ffffff", blockBg:"#0f766e" },
  mint: { bg:"#d1fae5", fg:"#0f172a", soft:"#334155", accent:"#0f766e",
          pillBg:"#0f766e", pillFg:"#d1fae5", tagBg:"#0f766e", tagFg:"#ffffff", blockBg:"#0f766e" },
  snow: { bg:"#f8fafc", fg:"#0f172a", soft:"#475569", accent:"#0f766e",
          pillBg:"#0f766e", pillFg:"#ffffff", tagBg:"#0f766e", tagFg:"#ffffff", blockBg:"#0f766e" },
};

// Tamanhos predefinidos
const SIZES = {
  square:   { w:1080, h:1080, padX:88, padTop:88,  padBottom:88,  story:false },
  portrait: { w:1080, h:1350, padX:88, padTop:100, padBottom:100, story:false },
  story:    { w:1080, h:1920, padX:90, padTop:260, padBottom:360, story:true  },
};

// Funções auxiliares para desenho
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const lines = [];
  const paragraphs = text.split('\n');
  
  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) {
      lines.push('');
      continue;
    }
    
    let line = '';
    const words = paragraph.split(/\s+/);
    
    for (const word of words) {
      const testLine = line ? `${line} ${word}` : word;
      const metrics = ctx.measureText(testLine);
      
      if (metrics.width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = testLine;
      }
    }
    
    if (line) lines.push(line);
  }
  
  return lines;
}

function drawLogo(ctx, x, y, size, circleFill, markFill) {
  const s = size / 152;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = circleFill;
  ctx.beginPath();
  ctx.arc(76, 76, 76, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = markFill;
  ctx.beginPath();
  ctx.moveTo(36, 63);
  ctx.lineTo(121, 63);
  ctx.lineTo(101, 130);
  ctx.lineTo(50, 130);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = markFill;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(44, 63);
  ctx.lineTo(24, 63);
  ctx.stroke();
  ctx.restore();
}

function drawBrand(ctx, fmt, th, x, onDark) {
  const size = 64;
  drawLogo(ctx, x, fmt.padTop, size, onDark ? '#fff' : th.accent, onDark ? th.bg : '#fff');
  ctx.fillStyle = onDark ? '#fff' : th.fg;
  ctx.font = `800 44px Arial, sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText('Vendly', x + size + 20, fmt.padTop + size * 0.72);
}

function drawFooter(ctx, fmt, color, text, centered) {
  if (!text) return;
  ctx.fillStyle = color;
  ctx.font = `700 ${fmt.h > 1200 ? 38 : 32}px Arial, sans-serif`;
  ctx.textAlign = centered ? 'center' : 'left';
  ctx.fillText(text, centered ? fmt.w / 2 : fmt.padX, fmt.h - fmt.padBottom);
}

// Layout clássico
async function renderClassicLayout(ctx, fmt, th, config) {
  const centered = config.align === 'center';
  const maxW = fmt.w - fmt.padX * 2;
  const anchorX = centered ? fmt.w / 2 : fmt.padX;
  
  ctx.fillStyle = th.bg;
  ctx.fillRect(0, 0, fmt.w, fmt.h);
  
  drawBrand(ctx, fmt, th, centered ? fmt.w / 2 - 150 : fmt.padX, 
            th.bg !== '#f8fafc' && th.bg !== '#d1fae5');
  
  const big = fmt.h > 1200;
  const titleSize = big ? 100 : 88;
  const subSize = big ? 42 : 38;
  
  let y = fmt.padTop + 220;
  
  // Desenhar selo (pill)
  if (config.pill) {
    const pillSize = 28;
    ctx.font = `700 ${pillSize}px Arial, sans-serif`;
    const pillText = config.pill.toUpperCase();
    const pillW = ctx.measureText(pillText).width + 62 * 1.23;
    const pillX = centered ? fmt.w / 2 - pillW / 2 : fmt.padX;
    
    ctx.fillStyle = th.pillBg;
    roundRect(ctx, pillX, y, pillW, 62, 31);
    ctx.fill();
    
    ctx.fillStyle = th.pillFg;
    ctx.textAlign = 'center';
    ctx.fillText(pillText, pillX + pillW / 2, y + 62 * 0.66);
    ctx.textAlign = centered ? 'center' : 'left';
    
    y += 96;
  }
  
  // Desenhar título
  if (config.title) {
    ctx.font = `800 ${titleSize}px Arial, sans-serif`;
    ctx.fillStyle = th.fg;
    ctx.textAlign = centered ? 'center' : 'left';
    
    const lines = wrapText(ctx, config.title, maxW);
    const lh = titleSize * 1.03;
    
    lines.forEach((line, i) => {
      ctx.fillText(line, anchorX, y + lh * (i + 0.82));
    });
    
    y += lines.length * lh + 34;
  }
  
  // Desenhar subtítulo
  if (config.sub) {
    ctx.font = `500 ${subSize}px Arial, sans-serif`;
    ctx.fillStyle = th.soft;
    ctx.textAlign = centered ? 'center' : 'left';
    
    const lines = wrapText(ctx, config.sub, maxW);
    const lh = subSize * 1.35;
    
    lines.forEach((line, i) => {
      ctx.fillText(line, anchorX, y + lh * (i + 0.8));
    });
  }
  
  drawFooter(ctx, fmt, th.soft, config.footer, centered);
}

// Rota de health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Rota principal para criar posts
app.post('/api/posts', upload.single('backgroundImage'), async (req, res) => {
  try {
    const {
      size = 'square',
      layout = 'classico',
      theme = 'teal',
      align = 'left',
      title = '',
      subtitle = '',
      pill = '',
      footer = 'vendly.lat · 14 dias grátis',
      tags = ''
    } = req.body;

    // Validações
    if (!SIZES[size]) {
      return res.status(400).json({ error: `Tamanho inválido. Use: ${Object.keys(SIZES).join(', ')}` });
    }
    
    if (!THEMES[theme]) {
      return res.status(400).json({ error: `Tema inválido. Use: ${Object.keys(THEMES).join(', ')}` });
    }

    const fmt = SIZES[size];
    const th = THEMES[theme];
    
    // Criar canvas
    const canvas = createCanvas(fmt.w, fmt.h);
    const ctx = canvas.getContext('2d');
    
    // Configurar antialiasing
    ctx.quality = 'best';
    ctx.patternQuality = 'best';
    ctx.antialias = 'subpixel';
    
    // Configuração do post
    const config = {
      title,
      sub: subtitle,
      pill,
      footer,
      align,
      tags: tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : []
    };
    
    // Renderizar layout (por enquanto apenas clássico)
    await renderClassicLayout(ctx, fmt, th, config);
    
    // Salvar imagem
    const filename = `post-${uuidv4()}.png`;
    const filepath = path.join(outputDir, filename);
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(filepath, buffer);
    
    // URL da imagem
    const imageUrl = `${req.protocol}://${req.get('host')}/images/${filename}`;
    
    res.json({
      success: true,
      imageUrl,
      filename,
      dimensions: {
        width: fmt.w,
        height: fmt.h
      },
      config: {
        size,
        layout,
        theme,
        align
      }
    });
    
  } catch (error) {
    console.error('Erro ao gerar post:', error);
    res.status(500).json({ 
      error: 'Erro ao gerar imagem',
      message: error.message 
    });
  }
});

// Rota para listar posts gerados
app.get('/api/posts', (req, res) => {
  try {
    const files = fs.readdirSync(outputDir)
      .filter(f => f.endsWith('.png'))
      .map(f => ({
        filename: f,
        url: `${req.protocol}://${req.get('host')}/images/${f}`,
        created: fs.statSync(path.join(outputDir, f)).birthtime
      }))
      .sort((a, b) => b.created - a.created);
    
    res.json({
      success: true,
      count: files.length,
      posts: files
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Erro ao listar posts',
      message: error.message 
    });
  }
});

// Rota para deletar um post
app.delete('/api/posts/:filename', (req, res) => {
  try {
    const { filename } = req.params;
    const filepath = path.join(outputDir, filename);
    
    if (!fs.existsSync(filepath)) {
      return res.status(404).json({ error: 'Post não encontrado' });
    }
    
    fs.unlinkSync(filepath);
    res.json({ 
      success: true, 
      message: 'Post deletado com sucesso' 
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Erro ao deletar post',
      message: error.message 
    });
  }
});

// Rota para obter informações disponíveis
app.get('/api/info', (req, res) => {
  res.json({
    sizes: Object.keys(SIZES).map(key => ({
      key,
      ...SIZES[key]
    })),
    themes: Object.keys(THEMES),
    layouts: ['classico'],
    alignments: ['left', 'center']
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 API Post Maker rodando em http://localhost:${PORT}`);
  console.log(`📸 Imagens salvas em: ${outputDir}`);
  console.log(`📚 Documentação: http://localhost:${PORT}/api/info`);
});

module.exports = app;
