import { contactService } from '../services/contactService.js';

export const contactController = {
  /**
   * POST /api/contact
   * Handles contact form submissions.
   * Does not claim successful email delivery unless a real email service is configured.
   */
  submitContact: async (req, res) => {
    try {
      const result = await contactService.submitContact(req.body);

      if (!result.success) {
        return res.status(400).json({
          success: false,
          error: result.error,
        });
      }

      return res.status(200).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: 'Failed to process contact submission',
      });
    }
  },
};
