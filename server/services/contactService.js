/**
 * Contact service - handles contact form submissions.
 *
 * Sends contact messages via email using Nodemailer (Gmail SMTP).
 * Falls back gracefully when email service is not configured.
 */
import { sendContactEmail, isConfigured } from './emailService.js';

/**
 * Validate and sanitize contact form data.
 */
const sanitize = (value) => {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[<>&"']/g, (char) => {
    const map = { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' };
    return map[char] || char;
  });
};

export const contactService = {
  submitContact: async (data) => {
    const name = sanitize(data.name);
    const email = sanitize(data.email);
    const message = sanitize(data.message);

    // Basic validation (duplicate of middleware for defense in depth)
    if (!name) {
      return { success: false, error: 'Name is required' };
    }
    if (!email) {
      return { success: false, error: 'Email is required' };
    }
    if (!message) {
      return { success: false, error: 'Message is required' };
    }

    // Send email via configured SMTP service
    const emailResult = await sendContactEmail({ name, email, message });

    if (!emailResult.success) {
      // Email service not configured or delivery failed
      // eslint-disable-next-line no-console
      console.log('[Contact Submission - Email Failed]', {
        name,
        email,
        message,
        receivedAt: new Date().toISOString(),
        error: emailResult.error,
      });

      return {
        success: false,
        error: isConfigured
          ? 'Failed to send email. Please try again later.'
          : 'Email service is not configured. Please contact the site owner directly.',
      };
    }

    // Email sent successfully
    // eslint-disable-next-line no-console
    console.log('[Contact Submission - Email Sent]', {
      name,
      email,
      message,
      receivedAt: new Date().toISOString(),
    });

    return {
      success: true,
      message: 'Message sent successfully',
    };
  },
};
