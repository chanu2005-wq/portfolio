/**
 * Email service - handles sending contact form emails via SMTP.
 *
 * Uses Nodemailer with Gmail SMTP by default. To use Gmail:
 * 1. Enable 2-Factor Authentication on your Google account.
 * 2. Generate an App Password (16 characters) at:
 *    https://myaccount.google.com/apppasswords
 * 3. Set EMAIL_USER and EMAIL_PASS environment variables.
 *    EMAIL_PASS is the App Password, NOT your regular Gmail password.
 *
 * Never commit real credentials to version control. Use .env.example
 * for placeholder values only.
 */
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const isConfigured =
  process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.EMAIL_PASS !== 'your-app-password-here';

let transporter = null;

if (isConfigured) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

/**
 * Send a contact form submission email.
 *
 * @param {object} data
 * @param {string} data.name - Sender's name
 * @param {string} data.email - Sender's email address
 * @param {string} data.message - Message body
 * @returns {Promise<{success: boolean, message?: string, error?: string}>}
 */
export const sendContactEmail = async ({ name, email, message }) => {
  if (!transporter) {
    return {
      success: false,
      error: 'Email service is not configured. Please set EMAIL_USER and EMAIL_PASS environment variables.',
    };
  }

  const recipient = process.env.CONTACT_EMAIL || 'chandrachanukya924@gmail.com';

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: recipient,
      subject: `New Contact Form Submission from ${name}`,
      replyTo: email,
      text: `
Name: ${name}
Email: ${email}

Message:
${message}

Received at: ${new Date().toISOString()}
      `.trim(),
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1f2937;">
          <h2 style="color: #2563eb;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Message:</strong></p>
          <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border-left: 4px solid #2563eb; margin-top: 8px;">
            ${message.replace(/\n/g, '<br>')}
          </div>
          <p style="margin-top: 24px; font-size: 14px; color: #6b7280;">
            Received at: ${new Date().toISOString()}
          </p>
        </div>
      `.trim(),
    });

    return {
      success: true,
      message: 'Email sent successfully',
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('[Email Service Error]', error.message);
    return {
      success: false,
      error: error.message || 'Failed to send email',
    };
  }
};

export { isConfigured };
