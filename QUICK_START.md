# 🚀 Guia de Início Rápido

## ⚡ Instalação e Execução (3 passos)

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor
npm start

# 3. Abrir no navegador
# http://localhost:3000
```

**Pronto!** Sua API está rodando em `http://localhost:3000` 🎉

---

## 🧪 Testar a API

### Opção 1: Teste Automático (Node.js)
```bash
node test-api.js
```

### Opção 2: Interface Visual
Abra no navegador:
```
open client-example.html
```

### Opção 3: cURL (Terminal)
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Meu primeiro post",
    "subtitle": "Criado via API!"
  }'
```

---

## 📸 Exemplo Rápido em JavaScript

```javascript
// Criar um post
const response = await fetch('http://localhost:3000/api/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    size: 'square',
    theme: 'teal',
    title: 'Promoção Especial',
    subtitle: 'Aproveite agora!',
    pill: 'NOVO'
  })
});

const data = await response.json();
console.log('URL da imagem:', data.imageUrl);

// Usar a imagem
document.getElementById('img').src = data.imageUrl;
```

---

## 🎨 Principais Parâmetros

| Parâmetro | Valores | Descrição |
|-----------|---------|-----------|
| `size` | `square`, `portrait`, `story` | Tamanho do post |
| `theme` | `teal`, `ink`, `mint`, `snow` | Tema de cores |
| `title` | texto | Título principal |
| `subtitle` | texto | Texto de apoio |
| `pill` | texto | Selo destacado |

---

## 📁 Onde estão as imagens?

As imagens geradas ficam em:
```
./generated/
```

Acesse via:
```
http://localhost:3000/images/nome-do-arquivo.png
```

---

## 🆘 Problemas Comuns

### Porta 3000 em uso?
Mude a porta:
```bash
PORT=8080 npm start
```

### Erro ao instalar dependências?
O pacote `canvas` precisa de dependências nativas:

**macOS:**
```bash
brew install pkg-config cairo pango libpng jpeg giflib librsvg
```

**Ubuntu/Debian:**
```bash
sudo apt-get install build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev
```

**Windows:**
Geralmente funciona direto. Se houver erro, instale [node-gyp prerequisites](https://github.com/nodejs/node-gyp#on-windows).

---

## 📚 Documentação Completa

Veja o arquivo `README.md` para:
- Lista completa de endpoints
- Todos os parâmetros disponíveis
- Exemplos avançados
- Guia de deploy

---

## 💡 Dicas

1. **Desenvolvimento:** Use `npm run dev` para reiniciar automaticamente
2. **Testes:** O arquivo `examples.http` tem exemplos prontos para VS Code (extensão REST Client)
3. **Preview:** Use o `client-example.html` para testar visualmente
4. **Limpeza:** Delete posts antigos via `DELETE /api/posts/:filename`

---

**🎯 Próximos Passos:**
- Experimente diferentes temas e tamanhos
- Integre com seu frontend
- Personalize os layouts
- Deploy em produção

**Divirta-se criando posts! 🚀**
