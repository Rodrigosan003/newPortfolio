const express = require('express');
const rateLimit = require('express-rate-limit');
const validator = require('validator');
const transporter = require('../config/mail');

const router = express.Router();

// ==================================================
// ANTI-SPAM 1: Limite de requisições por IP
// ==================================================
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // Máximo de 5 envios por IP nesse intervalo
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Muitas tentativas enviadas. Aguarde 15 minutos e tente novamente.',
  },
});

// CONFIGURAÇÃO NECESSÁRIA (OPCIONAL): Adicione ou remova palavras que você quer bloquear como spam
const SPAM_KEYWORDS = [
  'casino',
  'crypto',
  'bitcoin',
  'viagra',
  'loan',
  'seo service',
  'click here',
  'ganhe dinheiro rápido',
];

router.post('/', contactLimiter, async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      subject,
      message,
      website_honey, // Campo honeypot
      formLoadedAt,  // Timestamp de carregamento da página
    } = req.body;

    // ==================================================
    // ANTI-SPAM 2: Bloqueio de requisições sem User-Agent (scripts/bots simples)
    // ==================================================
    if (!req.get('user-agent')) {
      return res.status(400).json({
        success: false,
        message: 'Requisição inválida.',
      });
    }

    // ==================================================
    // ANTI-SPAM 3: Honeypot (bots costumam preencher campos ocultos)
    // ==================================================
    if (website_honey && website_honey.trim() !== '') {
      // Retorna sucesso falso para não alertar o bot que ele foi bloqueado
      return res.status(200).json({
        success: true,
        message: 'Mensagem enviada com sucesso!',
      });
    }

    // ==================================================
    // ANTI-SPAM 4: Tempo mínimo de preenchimento (3 segundos)
    // ==================================================
    const elapsedTime = Date.now() - Number(formLoadedAt);
    if (!formLoadedAt || Number.isNaN(elapsedTime) || elapsedTime < 3000) {
      return res.status(400).json({
        success: false,
        message: 'Envio rápido demais. Aguarde um momento e tente novamente.',
      });
    }

    // ==================================================
    // ANTI-SPAM 5: Validação dos campos
    // ==================================================
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, preencha nome, e-mail, assunto e mensagem.',
      });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, informe um endereço de e-mail válido.',
      });
    }

    // Valida telefone apenas se o usuário tiver preenchido
    let cleanPhone = 'Não informado';
    if (phone && phone.trim() !== '') {
      const digitsOnly = phone.replace(/\D/g, '');
      if (digitsOnly.length < 8 || digitsOnly.length > 15) {
        return res.status(400).json({
          success: false,
          message: 'Número de celular inválido.',
        });
      }
      cleanPhone = validator.escape(phone.trim());
    }

    if (
      name.trim().length < 2 ||
      name.length > 100 ||
      subject.length > 150 ||
      message.trim().length < 5 ||
      message.length > 3000
    ) {
      return res.status(400).json({
        success: false,
        message: 'Verifique o tamanho dos campos preenchidos.',
      });
    }

    // ==================================================
    // ANTI-SPAM 6: Bloqueio de excesso de links e palavras-chave de spam
    // ==================================================
    const linkMatches = message.match(/https?:\/\/|www\./gi);
    if (linkMatches && linkMatches.length > 2) {
      return res.status(400).json({
        success: false,
        message: 'Sua mensagem foi bloqueada por conter muitos links.',
      });
    }

    const lowerMessage = `${subject} ${message}`.toLowerCase();
    const hasSpamWord = SPAM_KEYWORDS.some((word) => lowerMessage.includes(word));
    if (hasSpamWord) {
      return res.status(400).json({
        success: false,
        message: 'Mensagem bloqueada pelo filtro anti-spam.',
      });
    }

    // Sanitização contra XSS / injeção de HTML no e-mail
    const safeName = validator.escape(name.trim());
    const safeEmail = validator.normalizeEmail(email.trim());
    const safeSubject = validator.escape(subject.trim());
    const safeMessageHtml = validator.escape(message.trim()).replace(/\n/g, '<br>');

    // Envio do e-mail
    await transporter.sendMail({
      from: `"Portfólio Rodrigo Anastácio" <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO,
      replyTo: safeEmail, // Permite responder diretamente para o visitante
      subject: `[Portfólio] ${safeSubject}`,
      text: `Nome: ${safeName}\nE-mail: ${safeEmail}\nTelefone: ${cleanPhone}\nAssunto: ${safeSubject}\n\nMensagem:\n${message.trim()}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2>Novo contato pelo Portfólio</h2>
          <p><strong>Nome:</strong> ${safeName}</p>
          <p><strong>E-mail:</strong> ${safeEmail}</p>
          <p><strong>Celular:</strong> ${cleanPhone}</p>
          <p><strong>Assunto:</strong> ${safeSubject}</p>
          <hr />
          <p><strong>Mensagem:</strong></p>
          <p>${safeMessageHtml}</p>
        </div>
      `,
    });

    return res.status(200).json({
      success: true,
      message: 'Mensagem enviada com sucesso! Em breve entrarei em contato.',
    });
  } catch (error) {
    console.error('Erro ao enviar e-mail de contato:', error);
    return res.status(500).json({
      success: false,
      message: 'Ocorreu um erro ao enviar sua mensagem. Tente novamente mais tarde.',
    });
  }
});

module.exports = router;