import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

type ContactBody = {
  name: string;
  email: string;
  message: string;
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const { name, email, message } = body as ContactBody;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 });
  }

  const destinationEmail = process.env.CONTACT_DESTINATION_EMAIL;
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!destinationEmail) {
    return NextResponse.json(
      { error: 'Contact recipient email is not configured. Set CONTACT_DESTINATION_EMAIL.' },
      { status: 500 }
    );
  }

  if (!smtpHost || !smtpUser || !smtpPass) {
    return NextResponse.json(
      {
        error:
          'Mail service is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS in your environment variables.'
      },
      { status: 500 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass
      }
    });

    await transporter.sendMail({
      from: `Portfolio Contact <${smtpUser}>`,
      to: destinationEmail,
      subject: 'New portfolio contact message from Breeze',
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br />')}</p>`
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form send error:', error);
    return NextResponse.json(
      { error: 'Unable to send message right now. Please try again later.' },
      { status: 500 }
    );
  }
}
