# Site portfólio

## Feito para demonstrar meus trabalhos.



![imagem do site portfólio](./public/assets/images/desktop.png)

# Rodrigo Anastácio — Portfólio

Portfólio pessoal desenvolvido para apresentar meus trabalhos, habilidades e serviços na área de desenvolvimento web.

O projeto reúne uma interface moderna e responsiva com um backend em **Node.js**, responsável pelo processamento e envio de mensagens através do formulário de contato.

## 🚀 Tecnologias

### Front-end
- HTML5
- CSS3
- JavaScript
- Bootstrap Icons
- Google Fonts
- ScrollReveal
- Typed.js

### Back-end
- Node.js
- Express.js
- Nodemailer
- Express Rate Limit
- Helmet
- CORS
- Validator
- Dotenv

## ✨ Funcionalidades

- Apresentação profissional.
- Seção sobre mim.
- Apresentação de serviços.
- Galeria de projetos.
- Formulário de contato funcional.
- Envio de mensagens por e-mail utilizando SMTP.
- Validação e sanitização dos dados recebidos.
- Proteção contra envios excessivos e mensagens automatizadas.
- Layout responsivo para diferentes dispositivos.

## 🛡️ Segurança do formulário

O backend implementa algumas medidas para reduzir o envio de mensagens indesejadas:

- Limitação de até 5 requisições por IP a cada 15 minutos.
- Validação dos campos recebidos.
- Verificação de endereços de e-mail.
- Sanitização dos dados para reduzir riscos de XSS e injeção de HTML.
- Campo Honeypot para identificar bots.
- Verificação do tempo mínimo de preenchimento.
- Bloqueio de palavras-chave e excesso de links.
- Cabeçalhos de segurança com Helmet.

## 📂 Estrutura do projeto

```text
newPortfolio/
│
├── public/
│   ├── assets/
│   │   ├── css/
│   │   ├── js/
│   │   └── images/
│   │
│   └── index.html
│
├── src/
│   ├── config/
│   │   └── mail.js
│   │
│   ├── routes/
│   │   └── contact.js
│   │
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

## ⚙️ Instalação e execução

### Pré-requisitos

- Node.js
- npm
- Uma conta de e-mail com acesso SMTP.

### 1. Clone o repositório

```bash
git clone https://github.com/Rodrigosan003/newPortfolio.git
```

### 2. Entre na pasta do projeto

```bash
cd newPortfolio
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000

FRONTEND_URL=http://localhost:3000

SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=seuemail@gmail.com
SMTP_PASS=sua_senha_de_app

MAIL_TO=destinatario@gmail.com
```

**Importante:** Se utilizar Gmail, gere uma senha de app nas configurações da sua Conta Google. Não utilize sua senha pessoal.

Nunca compartilhe o arquivo `.env` ou envie suas credenciais para o GitHub.

### 5. Inicie o servidor

Modo desenvolvimento:

```bash
npm run dev
```

Modo produção:

```bash
npm start
```

### 6. Acesse o projeto

Abra o navegador e acesse:

```text
http://localhost:3000
```

## 📧 Funcionamento do envio de e-mails

O formulário de contato envia os dados para a rota:

```text
POST /api/contact
```

O Express recebe a requisição, realiza as validações necessárias e utiliza o Nodemailer para encaminhar a mensagem através do servidor SMTP configurado.

As credenciais e configurações de e-mail são armazenadas em variáveis de ambiente, evitando a exposição de informações sensíveis no código-fonte.

## 🌐 Deploy

O projeto pode ser hospedado em plataformas que oferecem suporte a aplicações Node.js.

Para o ambiente de produção, configure as variáveis de ambiente diretamente na plataforma de hospedagem.

Certifique-se de atualizar `FRONTEND_URL` com o domínio utilizado pelo site e configurar corretamente as credenciais SMTP.

## 👨‍💻 Autor

**Rodrigo Anastácio**

Desenvolvedor Web | Front-end | UI/UX

- GitHub: [@Rodrigosan003](https://github.com/Rodrigosan003)
- LinkedIn: [Rodrigo Anastácio](https://www.linkedin.com/in/anastaciotech/)
- Portfólio: [Acessar site](https://github.com/Rodrigosan003/newPortfolio)

---

Desenvolvido com dedicação, criatividade e aprendizado contínuo.
