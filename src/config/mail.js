const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true', // true para porta 465, false para 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verifica na inicialização se a conexão com o servidor SMTP está configurada corretamente
transporter.verify((error) => {
  if (error) {
    console.error('Erro na configuração de e-mail (SMTP):', error.message);
  } else {
    console.log('Servidor SMTP pronto para enviar e-mails.');
  }
});

module.exports = transporter;