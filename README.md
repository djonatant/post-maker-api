# 📸 Post Maker API

API REST para criar posts personalizados de Instagram com geração automática de imagens.

## 🚀 Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor em modo desenvolvimento
npm run dev

# Ou iniciar em modo produção
npm start
```

A API estará disponível em `http://localhost:3000`

## 📋 Requisitos

- Node.js 14+
- NPM ou Yarn

## 🎨 Funcionalidades

- ✅ Geração de imagens para Instagram (Feed e Stories)
- ✅ Múltiplos layouts e temas de cores
- ✅ Textos personalizáveis (título, subtítulo, selo, rodapé)
- ✅ Suporte para diferentes tamanhos de post
- ✅ Alinhamento de texto configurável
- ✅ Upload de imagem de fundo (opcional)
- ✅ Retorna URL pública da imagem gerada
- ✅ Listagem de posts criados
- ✅ Remoção de posts

## 📚 Endpoints da API

### 1. Health Check
Verifica se a API está funcionando.

**Endpoint:** `GET /health`

**Resposta:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### 2. Criar Post
Gera uma imagem de post para Instagram.

**Endpoint:** `POST /api/posts`

**Content-Type:** `application/json` ou `multipart/form-data` (se enviar imagem)

**Parâmetros:**

| Parâmetro | Tipo | Obrigatório | Descrição | Valores Aceitos |
|-----------|------|-------------|-----------|-----------------|
| `size` | string | Não | Tamanho da imagem | `square` (1080×1080), `portrait` (1080×1350), `story` (1080×1920) |
| `layout` | string | Não | Estilo do layout | `classico` |
| `theme` | string | Não | Tema de cores | `teal`, `ink`, `mint`, `snow` |
| `align` | string | Não | Alinhamento do texto | `left`, `center` |
| `title` | string | Não | Título principal | Qualquer texto |
| `subtitle` | string | Não | Texto de apoio | Qualquer texto |
| `pill` | string | Não | Selo destacado | Texto curto (ex: "14 dias grátis") |
| `footer` | string | Não | Rodapé | Texto do rodapé (padrão: "vendly.lat · 14 dias grátis") |
| `tags` | string | Não | Tags separadas por vírgula | Ex: "promoção,novo,destaque" |
| `backgroundImage` | file | Não | Imagem de fundo | Arquivo de imagem (máx 10MB) |

**Exemplo de requisição (JSON):**
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "size": "square",
    "layout": "classico",
    "theme": "teal",
    "align": "center",
    "title": "Sua loja online no ar hoje.",
    "subtitle": "Monte o catálogo, personalize a vitrine e receba pedidos pelo link.",
    "pill": "14 dias grátis",
    "footer": "vendly.lat · Comece agora"
  }'
```

**Exemplo de requisição (com FormData/JavaScript):**
```javascript
const formData = new FormData();
formData.append('size', 'portrait');
formData.append('theme', 'mint');
formData.append('title', 'Promoção Especial');
formData.append('subtitle', 'Aproveite enquanto dura!');
formData.append('pill', 'NOVO');

fetch('http://localhost:3000/api/posts', {
  method: 'POST',
  body: formData
})
.then(response => response.json())
.then(data => console.log(data.imageUrl));
```

**Resposta de sucesso:**
```json
{
  "success": true,
  "imageUrl": "http://localhost:3000/images/post-a1b2c3d4-e5f6-7890-abcd-ef1234567890.png",
  "filename": "post-a1b2c3d4-e5f6-7890-abcd-ef1234567890.png",
  "dimensions": {
    "width": 1080,
    "height": 1080
  },
  "config": {
    "size": "square",
    "layout": "classico",
    "theme": "teal",
    "align": "center"
  }
}
```

---

### 3. Listar Posts
Lista todos os posts gerados.

**Endpoint:** `GET /api/posts`

**Resposta:**
```json
{
  "success": true,
  "count": 5,
  "posts": [
    {
      "filename": "post-abc123.png",
      "url": "http://localhost:3000/images/post-abc123.png",
      "created": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 4. Deletar Post
Remove um post específico.

**Endpoint:** `DELETE /api/posts/:filename`

**Exemplo:**
```bash
curl -X DELETE http://localhost:3000/api/posts/post-abc123.png
```

**Resposta:**
```json
{
  "success": true,
  "message": "Post deletado com sucesso"
}
```

---

### 5. Informações da API
Retorna configurações disponíveis.

**Endpoint:** `GET /api/info`

**Resposta:**
```json
{
  "sizes": [
    { "key": "square", "w": 1080, "h": 1080 },
    { "key": "portrait", "w": 1080, "h": 1350 },
    { "key": "story", "w": 1080, "h": 1920 }
  ],
  "themes": ["teal", "ink", "mint", "snow"],
  "layouts": ["classico"],
  "alignments": ["left", "center"]
}
```

---

## 🎨 Temas Disponíveis

### `teal` (Verde Vendly - Padrão)
- Fundo verde escuro (#0f766e)
- Texto branco
- Destaques em verde claro

### `ink` (Escuro)
- Fundo preto azulado (#0f172a)
- Texto branco
- Destaques em verde água

### `mint` (Menta)
- Fundo verde claro (#d1fae5)
- Texto escuro
- Visual clean e suave

### `snow` (Claro)
- Fundo branco neve (#f8fafc)
- Texto escuro
- Minimalista

---

## 📐 Tamanhos Disponíveis

| Tamanho | Dimensões | Uso |
|---------|-----------|-----|
| `square` | 1080×1080 | Feed quadrado |
| `portrait` | 1080×1350 | Feed retrato (mais destaque) |
| `story` | 1080×1920 | Stories e Reels |

---

## 🔧 Exemplos de Uso

### Exemplo 1: Post simples
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Nova coleção disponível",
    "subtitle": "Confira agora em nossa loja"
  }'
```

### Exemplo 2: Post com tema escuro
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "size": "portrait",
    "theme": "ink",
    "title": "Black Friday",
    "subtitle": "Descontos de até 70%",
    "pill": "PROMOÇÃO"
  }'
```

### Exemplo 3: Story centralizado
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "size": "story",
    "theme": "mint",
    "align": "center",
    "title": "Novo produto lançado!",
    "pill": "NOVIDADE"
  }'
```

### Exemplo 4: Integração com JavaScript (Frontend)
```javascript
async function criarPost() {
  const response = await fetch('http://localhost:3000/api/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      size: 'square',
      theme: 'teal',
      title: 'Promoção Relâmpago',
      subtitle: 'Apenas hoje!',
      pill: 'URGENTE'
    })
  });
  
  const data = await response.json();
  
  if (data.success) {
    console.log('Imagem criada:', data.imageUrl);
    // Usar a URL da imagem
    document.getElementById('preview').src = data.imageUrl;
  }
}
```

### Exemplo 5: Node.js
```javascript
const axios = require('axios');

async function gerarPost() {
  try {
    const response = await axios.post('http://localhost:3000/api/posts', {
      size: 'portrait',
      theme: 'snow',
      title: 'Título do Post',
      subtitle: 'Descrição aqui',
      align: 'center'
    });
    
    console.log('URL da imagem:', response.data.imageUrl);
    return response.data.imageUrl;
  } catch (error) {
    console.error('Erro:', error.response?.data || error.message);
  }
}

gerarPost();
```

---

## 📁 Estrutura do Projeto

```
post-maker/
├── server.js              # Servidor Express
├── package.json          # Dependências
├── README.md            # Documentação
├── post-maker.html      # Interface web (opcional)
└── generated/           # Imagens geradas (criada automaticamente)
```

---

## 🚨 Tratamento de Erros

A API retorna erros no formato:

```json
{
  "error": "Descrição do erro",
  "message": "Detalhes técnicos"
}
```

**Códigos HTTP:**
- `200` - Sucesso
- `400` - Requisição inválida
- `404` - Recurso não encontrado
- `500` - Erro interno do servidor

---

## 🔒 Segurança

- Upload de imagens limitado a 10MB
- Apenas arquivos de imagem são aceitos
- Validação de parâmetros
- CORS habilitado

---

## 🌐 Deploy

### Heroku
```bash
# Login no Heroku
heroku login

# Criar app
heroku create meu-post-maker

# Deploy
git push heroku main

# Ver logs
heroku logs --tail
```

### Variáveis de ambiente
```bash
# .env
PORT=3000
NODE_ENV=production
```

---

## 📝 Licença

MIT

---

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

---

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no repositório do projeto.

---

## 🎯 Roadmap

- [ ] Mais layouts (bloco, número, citação, lista, fundo)
- [ ] Suporte para upload de logo customizado
- [ ] Geração de carrossel (múltiplas imagens)
- [ ] Templates salvos
- [ ] Integração direta com Instagram API
- [ ] Preview em tempo real via WebSocket
- [ ] Batch processing (criar múltiplos posts)
- [ ] Agendamento de posts

---

**Feito com ❤️ para Vendly**
