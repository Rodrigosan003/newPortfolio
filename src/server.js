const path = require('path');
// Carrega o .env que está na raiz (/newPortfolio/.env)
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const contactRoutes = require('./routes/contact');

const app = express();

// CONFIGURAÇÃO NECESSÁRIA: Mantenha como 1 se for hospedar no Render, Railway, Vercel, Nginx ou Cloudflare
app.set('trust proxy', 1);

// Segurança nos cabeçalhos HTTP permitindo os CDNs usados no seu HTML
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", 'https://unpkg.com'],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          'https://fonts.googleapis.com',
          'https://cdn.jsdelivr.net',
        ],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'https://cdn.jsdelivr.net'],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
      },
    },
  })
);

// CONFIGURAÇÃO NECESSÁRIA: Em produção, garanta que FRONTEND_URL no .env tenha o domínio correto do seu site
app.use(
  cors({
    origin: process.env.FRONTEND_URL || '*',
    methods: ['GET', 'POST'],
  })
);

// Leitura do corpo das requisições (limitado a 10kb para evitar abuso)
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Serve os arquivos estáticos do front-end (pasta /public)
app.use(express.static(path.resolve(__dirname, '../public')));

// Rota de contato
app.use('/api/contact', contactRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});