import { createRequire } from 'module';
const require = createRequire(import.meta.url);

export default async function handler(req, res) {
  // Carrega o nodemailer dinamicamente dentro da função
  const nodemailer = (await import('nodemailer')).default;

  if (req.method === 'POST') {
    const {
      isPatient,
      whoFor,
      mainSubject,
      desiredSpecialty,
      name,
      email,
      phone,
      message,
      howMet,
      contactPreference,
    } = req.body;

    // Configure o transporter do Nodemailer
    // Usaremos variáveis de ambiente para as credenciais
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // Seu e-mail do Gmail
        pass: process.env.EMAIL_PASS, // Sua Senha de App gerada
      },
    });

    // Defina para qual e-mail as mensagens do formulário serão enviadas
    const mailTo = process.env.MAIL_TO || process.env.EMAIL_USER;

    // Opções do e-mail
    const mailOptions = {
      from: `"${name} (Site Mental Health)" <${process.env.EMAIL_USER}>`, // Remetente (seu e-mail)
      to: mailTo, // Destinatário (seu e-mail ou outro e-mail da clínica)
      replyTo: email, // Para responder diretamente ao usuário que preencheu
      subject: `Novo Contato do Site: ${mainSubject}`,
      html: `
        <p>Você recebeu uma nova mensagem do formulário de contato do site Mental Health:</p>
        <ul>
          <li><strong>Nome:</strong> ${name}</li>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Telefone:</strong> ${phone}</li>
          <li><strong>Já é paciente?:</strong> ${isPatient}</li>
          <li><strong>Atendimento para:</strong> ${whoFor}</li>
          <li><strong>Assunto Principal:</strong> ${mainSubject}</li>
          ${desiredSpecialty ? `<li><strong>Especialidade Desejada:</strong> ${desiredSpecialty}</li>` : ''}
          ${howMet ? `<li><strong>Como nos conheceu?:</strong> ${howMet}</li>` : ''}
          ${contactPreference ? `<li><strong>Melhor horário para contato?:</strong> ${contactPreference}</li>` : ''}
        </ul>
        <p><strong>Mensagem:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: 'Email enviado com sucesso!' });
    } catch (error) {
      console.error('Erro ao enviar e-mail:', error);
      res.status(500).json({ message: 'Erro ao enviar e-mail.', error: error.message });
    }
  } else {
    // Lida com qualquer outro método HTTP que não seja POST
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Método ${req.method} não permitido`);
  }
} 