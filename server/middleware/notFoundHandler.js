/**
 * 404 Not Found handler for routes that do not match any API endpoint.
 */
export const notFoundHandler = (req, res) => {
  return res.status(404).json({
    success: false,
    error: `Route ${req.originalUrl} not found`,
  });
};
