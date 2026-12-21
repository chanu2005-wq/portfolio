/**
 * Contact service - handles contact form submissions.
 *
 * Sends contact messages via email using Nodemailer (Gmail SMTP).
 * Falls back gracefully when email service is not configured.
 */
import { query } from '../config/db.js';
import { sendContactEmail } from './emailService.js';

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

    try {
      const result = await query(
        `INSERT INTO contacts (name, email, message, email_status)
         VALUES ($1, $2, $3, 'pending')
         RETURNING id, name, email, message, email_status, created_at`,
        [name, email, message]
      );

      const contactRow = result.rows[0];

      // Send email notification after successful DB insert
      const emailResult = await sendContactEmail({ name, email, message });

      if (emailResult.success) {
        // Email sent successfully — mark as sent
        await query(
          `UPDATE contacts SET email_status = 'sent' WHERE id = $1`,
          [contactRow.id]
        );
        contactRow.email_status = 'sent';
      } else {
        // Email failed — mark as failed but keep the contact record
        console.error('[Email Send Failed]', {
          contactId: contactRow.id,
          error: emailResult.error,
        });
        await query(
          `UPDATE contacts SET email_status = 'failed' WHERE id = $1`,
          [contactRow.id]
        );
        contactRow.email_status = 'failed';
      }

      return {
        success: true,
        message: 'Message received successfully',
        data: contactRow,
      };
    } catch (error) {
      console.error('Database error inserting contact:', error.message);
      return {
        success: false,
        error: 'Failed to save contact message. Please try again later.',
      };
    }
  },
};
