export function notConfigured(resource) {
  return (_request, response) => {
    response.status(503).json({
      error: `${resource} is not configured yet. No data was read or written.`,
      configured: false,
    });
  };
}