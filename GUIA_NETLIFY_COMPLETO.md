# GUIA COMPLETO: PUBLICAR SITE SOMA NO NETLIFY

---

## 📋 INFORMAÇÕES DO SITE SOMA

### **Tipo de Site:**
**Site Estático HTML/CSS/JavaScript**

Um site estático é aquele que não precisa de servidor backend, banco de dados ou processamento no servidor. É composto apenas por arquivos HTML, CSS e JavaScript que rodam no navegador do usuário.

### **Formato do Site:**
- **Linguagem:** HTML5 + CSS3 + JavaScript Vanilla
- **Estrutura:** Arquivos estáticos (sem backend)
- **Responsivo:** Sim (funciona em mobile, tablet e desktop)
- **Interatividade:** JavaScript puro (sem frameworks)

### **Arquivos do Site:**
```
soma_web/
├── index.html              (Página principal - 26KB)
├── styles.css              (Estilos CSS - 18KB)
├── script.js               (JavaScript - 11KB)
├── qr_code_netlify.png     (QR Code - 649 bytes)
├── qr_code_soma_funcional.png (QR Code alternativo - 7.2KB)
├── downloads/              (Pasta com PDFs)
│   ├── manual_soma.pdf
│   ├── perguntas_cartas.pdf
│   ├── regulacao_emocional.pdf
│   └── instrumentos_autorregulacao.pdf
└── README.md               (Documentação)
```

---

## 🎯 O QUE O SITE CONTÉM

### **Conteúdo Principal:**
- **30 Cartas Terapêuticas** (Imaginário, Real, Simbólico)
- **8 Alunos** com contatos e matrículas
- **2 Professoras** orientadoras
- **Informações da USJT** Vila Leopoldina
- **4 PDFs** para download
- **8 Perguntas Frequentes** (FAQ)
- **Navegação Intuitiva** com menu responsivo

### **Funcionalidades:**
- Abas interativas para alternar entre registros de cartas
- Acordeão para expandir/recolher FAQ
- Menu responsivo para mobile
- Botão flutuante "Voltar ao Topo"
- Links de contato direto com a equipe
- Downloads de recursos em PDF

---

## 🚀 COMO PUBLICAR NO NETLIFY

### **Passo 1: Preparar o Repositório Git**

Se você não tem um repositório Git, crie um:

```bash
cd /home/ubuntu/soma_web
git init
git add .
git commit -m "Site SOMA - Versão inicial"
```

### **Passo 2: Fazer Upload para GitHub**

1. Vá para https://github.com/new
2. Crie um novo repositório chamado "soma"
3. Siga as instruções para fazer push do código:

```bash
git remote add origin https://github.com/seu-usuario/soma.git
git branch -M main
git push -u origin main
```

### **Passo 3: Conectar ao Netlify**

1. Acesse https://app.netlify.com
2. Clique em "New site from Git"
3. Selecione "GitHub"
4. Autorize o Netlify a acessar seu GitHub
5. Selecione o repositório "soma"

### **Passo 4: Configurar Build Settings**

Na tela de configuração do Netlify, preencha EXATAMENTE assim:

| Campo | Valor | Explicação |
|-------|-------|-----------|
| **Branch to deploy** | `main` | A branch principal do seu repositório |
| **Base directory** | (deixar vazio) | Os arquivos estão na raiz do repositório |
| **Build command** | (deixar vazio) | Não precisa build (site estático) |
| **Publish directory** | `.` | Publica todos os arquivos da raiz |
| **Functions directory** | `netlify/functions` | Deixar como padrão (não usamos) |

### **Passo 5: Variáveis de Ambiente**

**Não precisa adicionar nenhuma variável de ambiente.**

O site é totalmente estático e não usa APIs externas ou variáveis de configuração.

### **Passo 6: Deploy**

1. Clique em "Deploy site"
2. Aguarde o deploy ser concluído (normalmente 1-2 minutos)
3. Seu site estará disponível em um domínio temporário (ex: `random-name.netlify.app`)

### **Passo 7: Configurar Domínio Personalizado (Opcional)**

Para usar `somapsi.netlify.app`:

1. Vá para "Site settings" → "Domain management"
2. Clique em "Add custom domain"
3. Digite `somapsi.netlify.app`
4. Siga as instruções para configurar o DNS

---

## 📁 ESTRUTURA TÉCNICA DO SITE

### **index.html**
- Arquivo principal que define a estrutura HTML
- Contém todas as seções do site (header, hero, sobre, cartas, equipe, etc.)
- Referencia o CSS e JavaScript
- **Tamanho:** 26KB

### **styles.css**
- Define o design visual do site
- Cores: vinho, azul, ouro (tema SOMA)
- Responsivo com media queries para mobile
- Animações suaves
- **Tamanho:** 18KB

### **script.js**
- Adiciona interatividade ao site
- Controla as abas de cartas
- Abre/fecha o FAQ
- Menu responsivo para mobile
- Botão "Voltar ao Topo"
- **Tamanho:** 11KB

### **Pasta downloads/**
- Contém 4 PDFs para download
- Manual terapêutico
- Perguntas das cartas
- Material sobre regulação emocional
- Instrumentos de autorregulação
- **Tamanho total:** ~1.3MB

---

## 🔧 CONFIGURAÇÕES IMPORTANTES

### **Não é necessário:**
- ❌ Node.js
- ❌ npm ou yarn
- ❌ Build command
- ❌ Variáveis de ambiente
- ❌ Banco de dados
- ❌ Backend/servidor

### **É necessário:**
- ✅ Repositório Git (GitHub, GitLab ou Bitbucket)
- ✅ Conta Netlify (gratuita)
- ✅ Arquivos HTML/CSS/JS

---

## 📊 DADOS DO SITE SOMA

### **Equipe (8 Alunos):**
1. Maria Fernanda Martins Eto - Matrícula: 824126392
2. Sabrina Calazans Oliveira Machado - Matrícula: 824117306
3. Júlia Mira Croda - Matrícula: 824147947
4. Francisco Revenny Araujo Silva - Matrícula: 82420744
5. Ana Laura Marques Sacchi - Matrícula: 823115430 - Email: amarquessacchi@gmail.com
6. Ana Luiza Dos Santos - Matrícula: 824222443
7. Júlia Gabrielly de Lima - Matrícula: 824217512

### **Professoras Orientadoras:**
1. Maria Rita Polo Gascon
2. Alessandra Finardi Dastoli

### **Instituição:**
- **Nome:** Universidade São Judas Tadeu (USJT)
- **Campus:** Vila Leopoldina
- **Tema:** Emoções
- **Curso:** Psicologia

### **Cartas (30 Total):**
- **Imaginário:** 10 cartas (exploram corpo e totalidade)
- **Real:** 10 cartas (situações concretas)
- **Simbólico:** 10 cartas (significados profundos)

---

## ✅ CHECKLIST PARA PUBLICAÇÃO

- [ ] Repositório Git criado
- [ ] Código enviado para GitHub
- [ ] Conta Netlify criada
- [ ] Repositório conectado ao Netlify
- [ ] Build settings preenchidos corretamente
- [ ] Deploy realizado com sucesso
- [ ] Site acessível em `somapsi.netlify.app`
- [ ] QR code testado e funcional
- [ ] Todos os links funcionando
- [ ] PDFs para download acessíveis

---

## 🎉 RESULTADO FINAL

**Link Permanente:** https://somapsi.netlify.app

**QR Code:** Aponta para o link acima

**Disponibilidade:** 24/7 - Sempre online

**Tipo:** Site estático hospedado gratuitamente no Netlify

---

## 📞 SUPORTE

Se tiver dúvidas:
1. Consulte a documentação do Netlify: https://docs.netlify.com
2. Verifique se todos os arquivos estão no repositório
3. Confirme que o build settings está correto
4. Teste o site em diferentes navegadores

---

**Data de Criação:** 27 de Novembro de 2024
**Versão:** 2.0 - Completa e Atualizada
**Status:** Pronto para Publicação Permanente
