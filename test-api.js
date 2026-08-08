/**
 * Script de teste para a API Post Maker
 * Execute com: node test-api.js
 */

const BASE_URL = 'http://localhost:3000';

async function testarAPI() {
  console.log('🧪 Iniciando testes da API Post Maker\n');

  try {
    // Teste 1: Health Check
    console.log('1️⃣  Testando Health Check...');
    const healthRes = await fetch(`${BASE_URL}/health`);
    const health = await healthRes.json();
    console.log('✅ Health:', health.status);
    console.log('');

    // Teste 2: Informações da API
    console.log('2️⃣  Obtendo informações da API...');
    const infoRes = await fetch(`${BASE_URL}/api/info`);
    const info = await infoRes.json();
    console.log('✅ Tamanhos disponíveis:', info.sizes.map(s => s.key).join(', '));
    console.log('✅ Temas disponíveis:', info.themes.join(', '));
    console.log('');

    // Teste 3: Criar post simples
    console.log('3️⃣  Criando post simples (square, teal)...');
    const post1 = await criarPost({
      size: 'square',
      theme: 'teal',
      title: 'Teste de Post Simples',
      subtitle: 'Este é um teste da API'
    });
    console.log('✅ Post criado:', post1.imageUrl);
    console.log('');

    // Teste 4: Criar post portrait
    console.log('4️⃣  Criando post portrait (ink theme)...');
    const post2 = await criarPost({
      size: 'portrait',
      theme: 'ink',
      align: 'center',
      title: 'Post Portrait Centralizado',
      subtitle: 'Tema escuro com alinhamento central',
      pill: 'TESTE'
    });
    console.log('✅ Post criado:', post2.imageUrl);
    console.log('');

    // Teste 5: Criar story
    console.log('5️⃣  Criando story (mint theme)...');
    const post3 = await criarPost({
      size: 'story',
      theme: 'mint',
      title: 'Story para Instagram',
      pill: 'NOVO'
    });
    console.log('✅ Story criado:', post3.imageUrl);
    console.log('');

    // Teste 6: Listar posts
    console.log('6️⃣  Listando todos os posts criados...');
    const listRes = await fetch(`${BASE_URL}/api/posts`);
    const list = await listRes.json();
    console.log(`✅ Total de posts: ${list.count}`);
    if (list.posts.length > 0) {
      console.log('   Últimos posts:');
      list.posts.slice(0, 3).forEach(p => {
        console.log(`   - ${p.filename} (${new Date(p.created).toLocaleString()})`);
      });
    }
    console.log('');

    // Teste 7: Teste com erro (tema inválido)
    console.log('7️⃣  Testando validação (tema inválido)...');
    try {
      await criarPost({
        theme: 'tema_invalido',
        title: 'Este post deve falhar'
      });
    } catch (error) {
      console.log('✅ Erro capturado corretamente:', error.message);
    }
    console.log('');

    console.log('🎉 Todos os testes concluídos com sucesso!\n');
    console.log('📸 Acesse http://localhost:3000/api/posts para ver todos os posts');
    console.log('📸 As imagens estão em ./generated/\n');

  } catch (error) {
    console.error('❌ Erro durante os testes:', error.message);
    console.error('\n⚠️  Certifique-se de que a API está rodando:');
    console.error('   npm start\n');
  }
}

async function criarPost(data) {
  const response = await fetch(`${BASE_URL}/api/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  const result = await response.json();
  
  if (!response.ok) {
    throw new Error(result.error || 'Erro desconhecido');
  }

  return result;
}

// Executar testes
testarAPI();
